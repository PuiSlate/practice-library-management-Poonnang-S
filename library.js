// Tasks
// 1. Step 1: Create a Base Class
// ○ Define a class LibraryItem to represent shared properties
// (title, id, isAvailable) and methods (e.g., checkOut() and
// returnItem()).
// */

class LibraryItem {
    constructor (title, id, isAvailable = true){
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }
    checkout(){
        if (this.isAvailable) {
            this.isAvailable = false;
            console.log(`"${this.title}" is available for checkout.`);
        }
        else {
            console.log(`"${this.title}" is not available for checkout.`);
        }
    }
    returnedItem(){
        if (this.isAvailable) {
            this.isAvailable = true;
            console.log(`"${this.title}" has been returned.`);
        }
        else {
            console.log(`"${this.title}" needs to be returned.`);
        }
    }
}
/*
2. Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.
*/

class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre){
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}
class DVD extends LibraryItem {
    constructor(title, id, isAvailable, director, duration){
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}
class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher){
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}
/*
3. Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.
*/
let TLOTR = new Book("The Lord of the Rings", 42, true, "JRR Tolkien", "Fantasy");
TLOTR.checkout();

let StarWars = new DVD("Star Wars: Revenge of the Sith", 404, false, "George Lukas", "Two Hours");
StarWars.returnedItem();

let Hello = new Magazine("Hello", 999, true, 23, "Reach PLC");
Hello.returnedItem();


console.log(TLOTR);
console.log(StarWars);
console.log(Hello);
/*
4. Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class.
*/


console.log(`"${TLOTR.title}" is availble for checkout: ${TLOTR.isAvailable} `);
console.log(`"${Hello.title}"'s publisher is "${Hello.publisher}".`);