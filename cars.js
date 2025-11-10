//define the actions of the Car object, method 
function displayCar()
{
    var make_line="<td>"+this.make+"</td>";
    var model_line="<td>"+this.model+"</td>";
    var year_line="<td>"+this.year+"</td>";
    var color_line="<td>"+this.color+"</td>";
    var price_line="<td>$"+this.price+"</td>";

    var row="<tr>"+make_line+model_line+year_line+color_line+price_line+"</tr>";
    document.write(row);
}

//define an object using a constructor function
function Car(make, model, year, color, price)
{
    //list of attributes for this object
    this.make=make;
    this.model=model;
    this.year=year;
    this.color=color;
    this.price=price;
    
    //assign the display method to this object
    this.display=displayCar;
}

//create an array of objects
var carInventory = [
    new Car("Chevrolet", "Malibu", 2020, "Blue", 22000),
    new Car("Ford", "Mustang", 2021, "Red", 26000),
    new Car("Toyota", "Camry", 2019, "Black", 24000),
    new Car("Honda", "Civic", 2022, "White", 25000),
    new Car("Nissan", "Altima", 2020, "Silver", 23000)
];

//create the table structure
document.write("<table>");
document.write("<caption>Car Inventory</caption>");
document.write("<tr><th>Make</th><th>Model</th><th>Year</th><th>Color</th><th>Price</th></tr>");

//display each car using the display method
for(var i = 0; i < carInventory.length; i++)
{
    carInventory[i].display();
}

document.write("</table>");