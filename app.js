// 1.	შექმენით ფუნქცია, რომელსაც გადაეცემა 
// პარამეტრებად ორი რიცხვი და ფუნქცია დაადგენს 
// არის თუ არა მეორე პარამეტრი წინას გამყოფი


// DRY    
// SRP

// 20

// 1500

// function canDevide(fullAmount, amount) {
//     // console.log(fullAmount % amount ==0);
    

//     // if(fullAmount % amount ==0){  // true fasle
//     //     return true
//     // }
//     // else {
//     //     return false
//     // }
//        return (fullAmount % amount ==0) // true false
// }

// console.log(canDevide(1500, 20))

// console.log(canDevide(1540, 20))

// console.log(canDevide(1585, 20))






// 2.	შექმენით ფუნქცია რომელსაც პარამეტრად 
// გადაეცემა რიცხვები (არაა დაკონკრეტებული რამდენი
//  რიცხვი) და დააბრუნებს ამ რიცხვების საშუალო 
// არითმეტიკულს.


// function findAverage(...num) {
//     // [2,30,60,60]
//    let sum =0
//    for(let el of num){
//      // sum = sum + el  //92
//        sum+=el
//    }
//    return sum / num.length
    
// }

// let avarage = findAverage(2,30,60,60,80,65)    // 49.5
// console.log(avarage);
// alert("საშუალო ქულა არის " + avarage)


// 2,30,60,60

    //  Math.round()  //  ამრგვალებს მათემატიკკურად  ,0 1 2 3 4  დაამრგვალებს ქვემოთ
    //                                        //      ,5 6 7 8 9  დაამგვალებს ზემოთ
    //  Math.floor()  // , ყოველთვის ამრგვალებს ქვემოთ
    //  Math.ceil()  //  ყოველთვის ამრგვალებს  ზემოტ

// console.log(Math.round(2.6))
// console.log(Math.floor(2.9999999999999))
// console.log(Math.ceil(2.0000000099))


// Math.random()    /// 0  დან 1 მდე  0,71264684631
// console.log(Math.round(Math.random()*50+50));

            //    50 დან 100 მდე
            //  50 ინტერვალი
            //  ვამრავლებთ ინტერვალზე და ვუმატებთ საწყისს

        //    1000 9999  5645 7898
// console.log(Math.round(Math.random()*8999+1000))




// 3.	შექმენით ფუქნცია რომელსაც 
// პარამეტრად გადაეცემა არაი სახელი და გვარი 
// (ცალ-ცალკე) და დააბრუნებს გაერთიანებულს სფეისით 
// გამოყოფილს. მაგალითად „John” და “Doe” უნდა 
// გარდაიქმნას “John Doe”

// ""   ''   ``  სტრინის ინტერპოლაცია- გამოსახვას

// function name(name, lastName) {
//     // return name + " " + lastName
//     return  `${name} ${lastName}`
// }


// console.log(name("John", "Doe"))



// 4.	შექმენით ფუნქცია რომელსაც პარამეტრად 
// გადაეცემა სტრინგების არაი და კონსოლში 
// დაბეჭდავს ამ სტრინგებს ყველას ცალ-ცალკე, 
// გარდაქმნილს დაბალ რეგისტრში და სფეისებისგან 
// გასუფთავებულს 



// function convertString(texts) {

//     for(let el of texts){
//         console.log(el.toLowerCase().trim());
//     }
// }



// convertString(["Jodsd0         ", "dfsfttFFFFtdstt"])


// function version2(...texts) {
//     let newArr = []
//     for(let el of texts){
//         newArr.push(el.toLowerCase().trim())
//     }
//     return newArr
// }


// console.log(version2("Jodsd0         ", "dfsfttFFFFtdstt"))




// for(let i = 0; i<10; i++){
//     console.log("hi")
// }



// console.log(Math.round(4.65656565))
// console.log(4.65656565.toPrecision(3));   // არგუმენტი ნისნავს ჯამში რამდენი რიცხვი დარჩეს 
// console.log(4.65656565.toFixed(2)); // არგუმენტი ნიშნავს რამდენი რიცხვი დარცეს მძიმმის მერე



// 5.toFixed()
// "text".toLowerCase()




// function name(params) {
    
// }  // რეგულარული ფუნქცია
// 2015


// ES6   =>


// function printRegular(){
//     console.log("hi");
    
// }    

///  ანონიმური ფუნქცია , ერჯერადი ფუნქცია
//  let print = () => {
//     console.log("hi");
//  }   

//  let print = () => console.log("hi");
   

//  print()


       /// ეროუ ფნქციას იყენებთ ქოლბექებში და როცა ერთხაზიანი ფუნქცია გვაქვს

    //  ქოლბექი არის ისეთი ფუნქცია რომელიც არგუმენტად ელოდება ფუნქციას       



   // some()   //  არაის ლემენტებს ამოწმებს რაღაც პირობაზე და თუ ზობიერთი აკმაყოფილბა ამ პირობას მაშინ დაგვიბრუნებს true-ს


    // let arr = [66,80,75,90]  ///    გამსვლელი ქულა არის 60


    // console.log(arr.some(el => el < 60))


    // //every()   // ყველა ელემენტმა უნდა დააკმაყოფილოს რაღაც პირობა


    // console.log(arr.every(el => el > 50))



  
    // ტერნარი ოპერატორი     ? :  


    // console.log(5>3 ? "მეტია" : "ნაკლებია");
    // console.log(arr.some(el => el < 60) ? "some" : (arr.every(el => el >100) ? " evry" : "false"));
    


    

// let arr = [66,80,75,90, 80] 

// //   აბრუნებს [80,90]  

// console.log(arr.filter(el => el > 70))
// console.log(arr.filter(el => el ==80))


// let names = ["john", "George", "anna",  "goga", "Gela"]

// console.log(names.filter(el => el.toLowerCase().includes("ge".toLowerCase())));



let arr = [66,80,75,90, 80]


// find აბრუნებს ერთ ელემენტს რომელიც პირველი შეხვდება 


// console.log(arr.find(el => el > 70));



// let greeting = x => x.toUpperCase()




// console.log(greeting("hi"))




// let numArr = [100,50,60,200, 90,70,160,135]


// console.log(numArr.sort((a,b) => a-b))




