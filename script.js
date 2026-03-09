let priceA = 190
let priceB = 190.03

let prevA = priceA
let prevB = priceB

let profit = 0
let tradeCount = 0

let engine = null

let latencyHistory = []
let maxLatency = 0

function updateOrderBook(){

let bids = ""
let asks = ""

for(let i=0;i<5;i++){

let bid = (priceA - Math.random()*0.5).toFixed(2)
let ask = (priceB + Math.random()*0.5).toFixed(2)

bids += "<div>"+bid+"</div>"
asks += "<div>"+ask+"</div>"

}

document.getElementById("bids").innerHTML = bids
document.getElementById("asks").innerHTML = asks

}

function updateRisk(){

let exposure = Math.abs(priceB-priceA)*100

document.getElementById("risk").innerText = exposure.toFixed(2)

}

function updateLatency(latency){

latencyHistory.push(latency)

if(latency > maxLatency){
maxLatency = latency
}

let avg = latencyHistory.reduce((a,b)=>a+b,0)/latencyHistory.length

document.getElementById("latency").innerText = latency
document.getElementById("avgLatency").innerText = avg.toFixed(2)
document.getElementById("maxLatency").innerText = maxLatency

}

function updatePrices(){

priceA += (Math.random()-0.5)*0.3
priceB += (Math.random()-0.5)*0.3

document.getElementById("priceA").innerText = priceA.toFixed(2)
document.getElementById("priceB").innerText = priceB.toFixed(2)

let arrowA = document.getElementById("arrowA")
let arrowB = document.getElementById("arrowB")

if(priceA > prevA){
arrowA.innerHTML="▲"
arrowA.className="green"
}else{
arrowA.innerHTML="▼"
arrowA.className="red"
}

if(priceB > prevB){
arrowB.innerHTML="▲"
arrowB.className="green"
}else{
arrowB.innerHTML="▼"
arrowB.className="red"
}

prevA = priceA
prevB = priceB

}

function logTrade(text){

const log = document.getElementById("log")

const entry = document.createElement("div")

entry.innerText = text

log.prepend(entry)

}

function startEngine(){

if(engine) return

engine = setInterval(()=>{

updatePrices()

updateOrderBook()

updateRisk()

const latency = Math.floor(Math.random()*6)

updateLatency(latency)

const spread = priceB-priceA

if(spread > 0.04){

const gain = spread*10

profit += gain

tradeCount++

document.getElementById("profit").innerText =
(profit>=0?"+":"")+profit.toFixed(2)

document.getElementById("profit").className =
profit>=0?"green":"red"

document.getElementById("trades").innerText = tradeCount

logTrade(
new Date().toLocaleTimeString()+
" | BUY NASDAQ $"+
priceA.toFixed(2)+
" → SELL NYSE $"+
priceB.toFixed(2)+
" | Profit $"+
gain.toFixed(2)
)

}

},200)

}

function stopEngine(){

clearInterval(engine)

engine = null

}

updatePrices()
updateOrderBook()
