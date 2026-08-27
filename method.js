const favDish = ['Ice Cream', "Panta vat morich diya", 5, "Chips", "Center Fruit"] ; 


 favDish.push("Vorta")

// console.log(favDish)

favDish.pop()

// console.log(favDish)

favDish.shift()

// console.log(favDish)

favDish.unshift("Peyaju")
// console.log(favDish)

const drink = favDish.includes("Rayat")
console.log(drink)





if (favDish.includes("Drink")){
    console.log("Tumi ki khawa ?");
} else {
    console.log("Try different one")
}
