import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';
import { addReadListLocalDB, addWishListLocalDB, getAllReadListFromLocalDB, getAllWishListFromLocalDB } from '../utils/localDB';

export const BookContext = createContext();


const BookProvider = ({children}) => {

    const [readList, setReadList] = useState(() => getAllReadListFromLocalDB());
    const [wishList, setWishList] = useState(() => getAllWishListFromLocalDB());



    // console.log(readList, "readList")
   
    const handleMarkAsRead = (currentBook) => {
        //step 1: store book id or store book object
        //step 2: where to store
        //step 3: array or collection
        //step 4: is the book is already exist then show a alert or toast
        //step 5: If not then add the book in the array of collection

        addReadListLocalDB(currentBook);

        const isExistBook = readList.find((book) => book.bookId === currentBook.bookId);
        if(isExistBook) {
            toast.error("This book is already exist");
        } else {
            setReadList([...readList, currentBook])
            toast.success(`${currentBook.bookName} is added to read list`)
        }
    //    console.log(currentBook, storedBooks, "book") 

    }

    const handleWiseList = (currentBook) => {
        //step 1: store book id or store book object
        //step 2: where to store
        //step 3: array or collection
        //step 4: is the book is already exist then show a alert or toast
        //step 5: If not then add the book in the array of collection


        addWishListLocalDB(currentBook);


         const isExistInReadList = readList.find(
            (book) => book.bookId === currentBook.bookId);

            if(isExistInReadList) {
                toast.error("This books is already in read list");
                return;
            }



        const isExistBook = wishList.find((book) => book.bookId === currentBook.bookId);
        if(isExistBook) {
            toast.error("This book is already exist");
        } else {
            setWishList([...wishList, currentBook])
            toast.success(`${currentBook.bookName} is added to wish list`)
        }
    //    console.log(currentBook, wishList, "books") 

    }


    const data = {
      readList,
      setReadList,
      handleMarkAsRead,
      wishList,
      setWishList,
      handleWiseList
    };
    return <BookContext.Provider value={data}>
        {children}
        </BookContext.Provider>
};

export default BookProvider;