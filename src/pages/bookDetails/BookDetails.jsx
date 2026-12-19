import React, { useContext} from 'react';  
import { useLoaderData, useParams } from 'react-router';  
import { BookContext } from '../../context/BookContext';

  
// const booksPromise = fetch("/booksData.json").then((res) => res.json());  
  
const BookDetails = () => {  
    const {bookId: bookparamsId} = useParams();  
    // console.log(typeof bookparamsId, "bookparamsId")  
  
    const books = useLoaderData();  
    // console.log(books, "books");  
    const expectedBook = books.find((book) => book.bookId === Number(bookparamsId));  
    // console.log(expectedBook, "expectedBook");  
    const {  
        bookId,   
        bookName,   
        author,   
        image,   
        review,   
        totalPages,   
        rating,   
        category,   
        tags,  
        publisher,  
        yearOfPublishing  
    }   
    = expectedBook;  
  
    const {handleMarkAsRead, handleWiseList} = useContext(BookContext);  
  
      
    return (  
       <div className="grid grid-cols-2 bg-base-100 shadow-sm container mx-auto my-8">  
  <figure className='w-full flex items-center justify-center bg-gray-100 rounded-xl'>  
    <img  
      src={image}  
      className='h-[400px]'   
      alt="Album" />  
  </figure>  
  <div className="card-body space-y-3">  
    <h2 className="card-title text-2xl">{bookName}</h2>  
    <h2 className="card-title text-2xl">By: {author}</h2>   
    <p className='py-2 border-y'>{category}</p>  
    <p>Review: {review}</p>  
    <div className="flex items-center gap-2">  
    {   
        tags.map((tag, ind) => (  
            <div key={ind} className="badge text-green-500 bg-green-100 font-bold">{tag}</div>  
        ))  
    }  
    </div>  
    <div className=" border-t space-y-3">  
        <div className='flex justify-center items-center gap-2'>  
           <span> Number of Pages:</span> <span>{totalPages}</span>  
        </div>  
        <div className='flex justify-center items-center gap-2'>  
           <span>Publisher:</span> <span>{publisher}</span>  
        </div>  
        <div className='flex justify-center items-center gap-2'>  
           <span>Publish time :</span> <span>{yearOfPublishing}</span>  
        </div>  
     <div className='flex items-center gap-2'>  
        <button className="btn" onClick={() => handleMarkAsRead(expectedBook)}>Mark as Read</button>  
        <button className="btn btn-primary" onClick={() => handleWiseList(expectedBook)}>Add to Wishlist</button>  
     </div>  
    </div>  
  </div>  
</div>  
    );  
};  
  
export default BookDetails; 


