import React from "react";
import Bookmark from "./Bookmark";
import SearchBookMark from "./SearchBookMark";

export default function BookmarkList({
  bookMarkList,
  onSearch,
  searchNotFound,
}) {
  return (
    <main class="p-8">
      <div class="max-w-7xl mx-auto space-y-10 px-4">
        {/* <!-- Search, Sort, and Filter Buttons --> */}
        <section class="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 p-6 shadow-2xl shadow-black/40 backdrop-blur">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* <!-- Search Bar --> */}
            <SearchBookMark onSearch={onSearch} />

            {/* <div class="flex-1"></div> */}

            {/* <!-- Sort Button --> */}

            <div class="flex flex-wrap gap-2">
              <button class="inline-flex items-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition hover:border-blue-500 hover:text-white">
                <svg
                  class="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 4h18l-8 8v6l-4 4v-8z"
                  ></path>
                </svg>
                Sort by
              </button>
            </div>
          </div>
        </section>

        {searchNotFound && (
          <p class="text-sm text-red-400 mt-2">
            No bookmarks found matching your search.
          </p>
        )}

        {/* <!-- Password Cards Grid --> */}
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {/* <!-- Card --> */}
          {bookMarkList.map((bookmark) => (
            <Bookmark key={bookmark.id} bookmark={bookmark} />
          ))}
        </div>
      </div>
    </main>
  );
}
