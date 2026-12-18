//Selecting Required items

const bookslist=document.querySelector("#book-container");
const addbtn=document.querySelector(".add-btn");
const titleval=document.querySelector("#title");
const authorval=document.querySelector("#author");
const pagesval=document.querySelector("#pages");
const bookcount=document.querySelector("#book-count");

//Creating an Empty Array For Book Initially
const books=[];


//creating object for storing book data
function book(name, author, pages) {
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();
    this.read=false;
    books.push(this); //pushing the current object in books array
}

//displaying card on htmml
function displaybooks(){
    bookslist.innerHTML='';
    let count=0;

    //iterating over each book
    books.forEach((book)=>{

    //creating a book card for every book in  book container
    const bookcard=document.createElement("div");
    const bookname=document.createElement("h3");
    const bookauth=document.createElement("p");
    const bookstat=document.createElement("p");
    const bookactions=document.createElement("div");
    const markbtn=document.createElement("button");
    const removebtn=document.createElement("button");
    
    //setting their attributes for css styling
    removebtn.setAttribute("class","remove-btn");
    bookcard.setAttribute("class","book-card");
    bookactions.setAttribute("class","book-actions")
    markbtn.setAttribute("class","read-btn")

    //doing some DOM manipulation
    bookslist.appendChild(bookcard);
    bookcard.appendChild(bookname);
    bookcard.appendChild(bookauth);
    bookcard.appendChild(bookstat);
    bookcard.appendChild(bookactions);
    bookactions.appendChild(markbtn);
    bookactions.appendChild(removebtn);

    bookname.textContent=book.name;
    bookauth.textContent=book.author;
    markbtn.textContent="Mark as Read";
    removebtn.textContent="Remove";
    count+=1;
    bookcount.textContent=count;

    //checking if the book is read or not (by default it is false in book object) and doing necessary DOM manipulation

    if (!book.read){
        bookstat.setAttribute("class","books-status not-read");
        bookstat.textContent="Not Read";
    }
    else{
        bookstat.setAttribute("class","books-status read");
        bookstat.textContent="Read";
    }

    //adding mark button functionality
    markbtn.addEventListener('click',()=>{
        book.read=true; //marks the selected book to true (by default it was false)

        displaybooks(); //redisplaying with updated data
    })

    //adding remove button functionality
    removebtn.addEventListener('click',()=>{
        const updatedbooks=books.filter((item)=>{
            return item.id!==book.id; //filtering out books which doesnt match selected book id and storing them in new updated books
        })
        books.length=0; //clearing the books array
        books.push(...updatedbooks);  //appending the books array (the selected book wont be added and displayed which is basically the work of this button) 

        displaybooks(); //redisplaying with updated data
    })
    })
}

//making add button work

addbtn.addEventListener('click',()=>{
   
    let user = new book(
        titleval.value,
        authorval.value,
        pagesval.value
    ); //making new object everytime user click this button after filling the data

    displaybooks(); //redisplaying with updated data

    //clearing the input fields for new data
    titleval.value = "";
    authorval.value = "";
    pagesval.value = "";
});


