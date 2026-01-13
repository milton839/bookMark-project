import React from 'react'
import Header from './Components/Header'
import AddBookmark from './Components/AddBookmark'
import BookmarkList from './Components/BookmarkList'
import Footer from './Components/Footer'
import { useState } from 'react'
import data from './data/bookMarkList'

export default function App() {
  const [bookMarkList, setBookMarkList] = useState(data);

  const onAddBookMark = (newBookmark) => {
    setBookMarkList([...bookMarkList, newBookmark]);
  }
  
  return (
    <>
      <Header />
      <AddBookmark onAddBookMark={onAddBookMark} />
      <BookmarkList bookMarkList={bookMarkList} />
      <Footer />
    </>
  )
}
