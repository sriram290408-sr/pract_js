let fl = [4,1,2,3,5]
let sl = [1,0,0,1,2,1,0,2]

let sum1 = 0
let sum2 = 0

for(let i = 0; i < 5; i = i+1){
    sum1 = sum1 + fl[i]
}
let avg_fl = sum1/5

for (let j = 0; j < 8; j = j+1){
    sum2 = sum2 + sl[j]
}
let avg_sl = sum2/8

if (avg_fl > avg_sl){
    console.log(fl)
}
else if (avg_fl < avg_sl){
    console.log(sl)
}
else{
    console.log("Both are equal")
}