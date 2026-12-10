from fastapi import FastAPI,HTTPException
from pydantic import BaseModel,Field
from decimal import Decimal,ROUND_HALF_UP
from typing import Optional
app=FastAPI(title='TripSphere Pricing and Search')
class Quote(BaseModel):
 nightly_rate:Decimal=Field(gt=0);nights:int=Field(gt=0,le=365);rooms:int=Field(gt=0,le=20);occupancy:int=Field(gt=0);room_capacity:int=Field(gt=0)
 seasonal_multiplier:Decimal=Field(default=Decimal('1'),gt=0,le=5);discount_percent:Decimal=Field(default=Decimal('0'),ge=0,le=100);tax_rate:Decimal=Field(default=Decimal('0'),ge=0,le=1);cancellation_fee_percent:Decimal=Field(default=Decimal('0'),ge=0,le=100);currency:str=Field(min_length=3,max_length=3)
@app.get('/health')
def health():return {'status':'ok'}
@app.post('/pricing/quote')
def quote(d:Quote):
 if d.occupancy>d.room_capacity*d.rooms:raise HTTPException(422,'Occupancy exceeds room capacity')
 q=Decimal('0.01');gross=(d.nightly_rate*d.nights*d.rooms*d.seasonal_multiplier).quantize(q,ROUND_HALF_UP);discount=(gross*d.discount_percent/100).quantize(q,ROUND_HALF_UP);sub=gross-discount;tax=(sub*d.tax_rate).quantize(q,ROUND_HALF_UP)
 return {'currency':d.currency.upper(),'gross':str(gross),'discount':str(discount),'subtotal':str(sub),'tax':str(tax),'total':str(sub+tax),'cancellation_fee':str((sub*d.cancellation_fee_percent/100).quantize(q,ROUND_HALF_UP))}
class Candidate(BaseModel):
 id:str;name:str;destination:str;nightly_rate:Decimal=Field(gt=0);rating:Optional[float]=Field(default=None,ge=0,le=5);available:bool
class Search(BaseModel):
 destination:str;guests:int=Field(gt=0);candidates:list[Candidate]
@app.post('/search/rank')
def rank(d:Search):
 rows=[x for x in d.candidates if x.available and d.destination.casefold() in x.destination.casefold()]
 rows.sort(key=lambda x:(-(x.rating or 0),x.nightly_rate))
 return {'assumptions':['Availability required','Rating descending','Nightly rate ascending as tie-breaker'],'data':[x.model_dump(mode='json') for x in rows]}
@app.get('/analytics/destination')
def analytics(destination:str):
 if len(destination.strip())<2:raise HTTPException(422,'Destination must contain at least two characters')
 return {'destination':destination.strip(),'note':'No analytics fabricated; submit current property candidates to /search/rank.'}
