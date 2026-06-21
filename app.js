/* 
var obj={

    name:"afzal",
    email:"afzal@gamilcom"
}

document.write(obj.name)

document.write("<br>"+obj["email"])


obj["address"]="Dadu"

document.write("<br>"+obj.address)

obj["email"]="afzalsolangiit26@gmail.com"


document.write("<br>"+obj["email"])

delete obj["email"]

console.log(obj)

*/

var stdList = [
    {
        name: "Ali",
        email: "ali@gmail.com",
        password: "Abc123"
    },
    {
        name: "omer",
        email: "omer@gmail.com",
        password: "Abc123"
    },
    {
        name: "saqib",
        email: "saqib@gmail.com",
        password: "Abc123"
    },
     {
        name: "saqib",
        email: "saqib@gmail.com",
        password: "Abc123"
    },
     {
        name: "saqib",
        email: "saqib@gmail.com",
        password: "Abc123"
    }
]
// console.log(stdList)

// document.write(stdList[1]["name"]+"<br>")

// document.write(stdList[1].name)

var show = document.getElementById("showData")

function ShowData() {
    for (var i = 0; i < stdList.length; i++) {
        var maindiv = document.createElement("div") //div tag create 
        var h1 = document.createElement("h1") //h1 tag create

        var text1 = document.createTextNode(stdList[i].name) //text insert
         h1.appendChild(text1)


        var b = document.createElement("b")
        var text2 = document.createTextNode(stdList[i].email)
        b.appendChild(text2)
       
        maindiv.appendChild(h1)
        maindiv.appendChild(b)
        show.appendChild(maindiv)
    }

}

ShowData()
