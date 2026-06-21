// /* 
// var obj={

// const { createElement } = require("react")

//     name:"afzal",
//     email:"afzal@gamilcom"
// }

// document.write(obj.name)

// document.write("<br>"+obj["email"])


// obj["address"]="Dadu"

// document.write("<br>"+obj.address)

// obj["email"]="afzalsolangiit26@gmail.com"


// document.write("<br>"+obj["email"])

// delete obj["email"]

// console.log(obj)

// */

// var stdList = [
//     {
//         name: "Ali",
//         email: "ali@gmail.com",
//         password: "Abc123"
//     },
//     {
//         name: "omer",
//         email: "omer@gmail.com",
//         password: "Abc123"
//     },
//     {
//         name: "saqib",
//         email: "saqib@gmail.com",
//         password: "Abc123"
//     },
//      {
//         name: "saqib",
//         email: "saqib@gmail.com",
//         password: "Abc123"
//     },
//      {
//         name: "saqib",
//         email: "saqib@gmail.com",
//         password: "Abc123"
//     }
// ]
// // console.log(stdList)

// // document.write(stdList[1]["name"]+"<br>")

// // document.write(stdList[1].name)

// var show = document.getElementById("showData")

// function ShowData() {
//     for (var i = 0; i < stdList.length; i++) {
//         var maindiv = document.createElement("div") //div tag create 
//         var h1 = document.createElement("h1") //h1 tag create

//         var text1 = document.createTextNode(stdList[i].name) //text insert
//          h1.appendChild(text1)


//         var b = document.createElement("b")
//         var text2 = document.createTextNode(stdList[i].email)
//         b.appendChild(text2)
       
//         maindiv.appendChild(h1)
//         maindiv.appendChild(b)
//         show.appendChild(maindiv)
//     }

// }

// ShowData()


var ecomData=[

    {
        name:"Burger",
        category: "Fast Food",
        price:350,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW1FjH9dDiPAXXhC05PCmRcUj5lcJ6dlwlry2Y7k64j-QJOCjLA0OJS_U&s=10"

    },

    {
        name:"Zinger Burger",
        category: "Fast Food",
        price:400,
        image:"https://twoclovesinapot.com/wp-content/uploads/2023/11/IMG_3963_jpg-768x1024.jpg"

    },

    {
        name:"Zinger Burger Deal",
        category: "Fast Food",
        price:750,
        image:"https://i0.wp.com/kingbroast.com/wp-content/uploads/2025/11/king-broast-party-deal5.webp?fit=500%2C500&ssl=1"

    },

    {
        name:"Karahi",
        category: "Desi Food",
        price:2400,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuuSw-Cs6MijwzdxWupdDqiLBZFc1wwfMgZl9gT1__QP9vR71chSR4WVdi&s=10"

    }
]

var show = document.getElementById("showData")
function showEcomCard(name){

    show.innerHTML=""
     for(var i=0;i<ecomData.length;i++){

        if(ecomData[i].category==name ||name=="All"){

        var createDiv=document.createElement("div")
        var img=document.createElement("img")
        img.setAttribute("src",ecomData[i].image)
        

        var h3=document.createElement("h3")
        var textH3=document.createTextNode(ecomData[i].name)
        h3.appendChild(textH3)

        var price=document.createElement("h5")
        // var priceText=document.createTextNode(ecomData[i].price)
        // price.appendChild(priceText)
        price.innerHTML="Price: "+ecomData[i].price


/*        var cat=document.createElement("p")
        var catText=document.createTextNode(ecomData[i].category)
        cat.appendChild(catText)
*/
        createDiv.appendChild(img)
        createDiv.appendChild(h3)
        createDiv.appendChild(price)
        // createDiv.appendChild(cat)

        show.appendChild(createDiv)

     }
    }
}

showEcomCard("All")

var categoryName=["All", "Fast Food", "Desi Food"]

var btns=document.getElementById("btns")

for(var i=0;i<categoryName.length;i++){

    // console.log(categoryName[i])
    var btn=document.createElement("button")

    btn.innerHTML=categoryName[i]
    btn.style.width="150px"
    btn.style.margin="3px"
    btn.style.height="50px"

    btn.setAttribute("onclick",`showEcomCard('${categoryName[i]}')`)

    btns.appendChild(btn)


}