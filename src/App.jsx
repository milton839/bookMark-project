import React from "react";
import Header from "./Components/Header";
import AddBookmark from "./Components/AddBookmark";
import BookmarkList from "./Components/BookmarkList";
import Footer from "./Components/Footer";
import { useState } from "react";
import data from "./data/bookMarkList";

export default function App() {
  const [originalBookMarkList, setOriginalBookMarkList] = useState(data); // only for search implement but not the best one
  const [bookMarkList, setBookMarkList] = useState(data);

  const onAddBookMark = (newBookmark) => {
    const updatedBookMarkList = [...bookMarkList, newBookmark];
    setBookMarkList(updatedBookMarkList);
    setOriginalBookMarkList(updatedBookMarkList);
  };

  const [searchNotFound, setSearchNotFound] = useState(false);

  const onSearch = (searchTerm) => {
    console.log(searchTerm);
    if (searchTerm === "") {
      setBookMarkList(originalBookMarkList);
    } else {
      const filteredList = bookMarkList.filter(
        (bookmark) => bookmark.url.toLowerCase() == searchTerm.toLowerCase()
      );
      if (filteredList.length > 0) setBookMarkList(filteredList);
      else {
        setBookMarkList([]);
        setSearchNotFound(true);
      }
    }
  };
  return (
    <>
      <Header />
      <AddBookmark onAddBookMark={onAddBookMark} />
      <BookmarkList
        bookMarkList={bookMarkList}
        onSearch={onSearch}
        searchNotFound={searchNotFound}
      />
      <Footer />
    </>
  );
}
