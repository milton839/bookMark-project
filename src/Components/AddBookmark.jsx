import React from "react";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

export default function AddBookmark({ onAddBookMark }) {
  const [bookMark, setBookMark] = useState({
    url: "",
    color: "#3b82f6",
    category: "",
    username: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState({
    url: "",
    category: "",
    username: "",
    password: "",
  });

  const successMsg = () =>
    toast.success("Wow new bookmark added successfully !");

  const handleChange = (e) => {
    setBookMark({
      ...bookMark,
      [e.target.name]: e.target.value,
    });

    // clear error message on input change
    setErrorMsg({
      ...errorMsg,
      [e.target.name]: "",
    });
  };

  function isValidHttpURL(input) {
    try {
      // normalize (protocol না থাকলে https যোগ)
      const url =
        (input.startsWith("http://") || input.startsWith("https://")) &&
        new URL(input);

      // protocol validation
      const allowedProtocols = ["http:", "https:"];
      return allowedProtocols.includes(url.protocol);
    } catch {
      return false;
    }
  }

  const isValidPassword = (password) => {
    if (password.length >= 6) return true;
    return false;
  };

  const validateBookMark = () => {
    const newErrors = {};
    if (!bookMark.url || !isValidHttpURL(bookMark.url))
      newErrors.url = "Please enter a valid URL (e.g. https://example.com)";
    if (!bookMark.category) newErrors.category = "Please select a category";
    if (!bookMark.username) newErrors.username = "Username is required";
    if (!bookMark.password || !isValidPassword(bookMark.password))
      newErrors.password = "Password is required (minimum 6 characters)";

    setErrorMsg(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleClick = (e) => {
    e.preventDefault();

    const isValid = validateBookMark();
    console.log(isValid);
    if (!isValid) return;

    // Data passing to parent component
    onAddBookMark(bookMark);

    // Show success message
    successMsg();

    // Reset the form after submission
    setBookMark({
      url: "",
      color: "#3b82f6",
      category: "",
      username: "",
      password: "",
    });
  };

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <form className="mb-10 rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900/70 to-neutral-800/40 p-8 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            New bookmark
          </p>
          <h2 className="text-2xl font-semibold">
            Store website credentials safely
          </h2>
          <p className="text-sm text-neutral-400">
            Fill the details below. Your brand color helps us render a matching
            favicon.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* <!-- Website URL Input --> */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Website URL
              </span>
              <input
                name="url"
                type="url"
                placeholder="https://example.com"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                value={bookMark.url}
                onChange={handleChange}
              />
              <span className="text-xs text-neutral-500">
                Include https:// for best results.
              </span>
              {errorMsg && (
                <span className="text-xs text-red-400">{errorMsg.url}</span>
              )}
            </label>

            {/* <!-- Color Picker --> */}
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Favicon color
                  </p>
                  <p className="text-xs text-neutral-500">
                    Select the accent color we should render.
                  </p>
                </div>
                <input
                  name="color"
                  type="color"
                  value={bookMark.color}
                  className="h-12 w-12 cursor-pointer rounded-full border border-neutral-700 bg-neutral-800 p-1 shadow-inner shadow-black/50"
                  onChange={handleChange}
                />
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs text-neutral-500">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800/80 text-[10px] font-semibold uppercase text-neutral-400">
                  Hex
                </span>
                <span>Matches any brand primary color.</span>
              </div>
            </div>

            {/* <!-- Category Select --> */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Category
              </span>
              <select
                className="w-full bg-transparent text-base text-white outline-none"
                onChange={handleChange}
                name="category"
              >
                <option className="bg-neutral-900 text-white">
                  Select category
                </option>
                <option className="bg-neutral-900 text-white">
                  Social Media
                </option>
                <option className="bg-neutral-900 text-white">
                  Development
                </option>
                <option className="bg-neutral-900 text-white">
                  Professional
                </option>
                <option className="bg-neutral-900 text-white">
                  Search Engine
                </option>
                <option className="bg-neutral-900 text-white">Streaming</option>
                <option className="bg-neutral-900 text-white">
                  Productivity
                </option>
                <option className="bg-neutral-900 text-white">
                  Entertainment
                </option>
                <option className="bg-neutral-900 text-white">Shopping</option>
                <option className="bg-neutral-900 text-white">
                  Social News
                </option>
              </select>
              <span className="text-xs text-neutral-500">
                Helps you filter quicker later.
              </span>
              {errorMsg && (
                <span className="text-xs text-red-400">
                  {errorMsg.category}
                </span>
              )}
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* <!-- Username Input --> */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Username
              </span>
              <input
                type="text"
                placeholder="Enter username"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                name="username"
                value={bookMark.username}
                onChange={handleChange}
              />
              <span className="text-xs text-neutral-500">
                Use workspace or personal handle.
              </span>
              {errorMsg && (
                <span className="text-xs text-red-400">
                  {errorMsg.username}
                </span>
              )}
            </label>

            {/* <!-- Password Input --> */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Password
              </span>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                name="password"
                value={bookMark.password}
                onChange={handleChange}
              />
              <span className="text-xs text-neutral-500">
                Choose at least 6 characters.
              </span>
              {errorMsg && (
                <span className="text-xs text-red-400">
                  {errorMsg.password}
                </span>
              )}
            </label>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-neutral-500">
            By submitting you confirm the entry is safe to store.
          </div>
          <div className="flex flex-1 justify-end gap-3">
            <button
              type="reset"
              className="w-full rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-500 hover:text-white md:w-auto"
              onClick={() =>
                setBookMark({
                  url: "",
                  color: "#3b82f6",
                  category: "",
                  username: "",
                  password: "",
                })
              }
            >
              Clear
            </button>
            <button
              type="submit"
              className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:w-auto"
              onClick={handleClick}
            >
              Add Bookmark
            </button>
            <ToastContainer />
          </div>
        </div>
      </form>
    </div>
  );
}
