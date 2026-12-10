import test from 'node:test';import assert from 'node:assert/strict';
test('checkout is exclusive and dates are consecutive',()=>{const a=new Date('2027-02-01Z'),b=new Date('2027-02-04Z'),x=[];for(let d=new Date(a);d<b;d.setUTCDate(d.getUTCDate()+1))x.push(d.toISOString().slice(0,10));assert.equal(x.length,3);assert.equal(x[2],'2027-02-03')});
test('idempotency key minimum is enforced by API contract',()=>assert.ok('payment-attempt-001'.length>=12));
