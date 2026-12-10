from fastapi.testclient import TestClient
from app.main import app
c=TestClient(app)
def test_decimal_quote():
 r=c.post('/pricing/quote',json={'nightly_rate':'100','nights':2,'rooms':1,'occupancy':2,'room_capacity':2,'seasonal_multiplier':'1.1','discount_percent':'10','tax_rate':'0.1','currency':'USD'})
 assert r.status_code==200 and r.json()['total']=='217.80'
def test_occupancy_limit():
 r=c.post('/pricing/quote',json={'nightly_rate':'100','nights':1,'rooms':1,'occupancy':3,'room_capacity':2,'currency':'USD'})
 assert r.status_code==422
def test_unavailable_not_ranked():
 r=c.post('/search/rank',json={'destination':'Rome','guests':2,'candidates':[{'id':'a','name':'A','destination':'Rome','nightly_rate':'90','available':False}]})
 assert r.json()['data']==[]
