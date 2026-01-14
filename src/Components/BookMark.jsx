import React from "react";
import { useState } from "react";

export default function Bookmark({ bookmark }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { url, username, password, color, category } = bookmark;

  const mainWebsiteName = (url) => {
        const hostname = new URL(url).hostname;
        const parts = hostname.split('.')
        if(parts[0] === 'www'){
          return parts[1];
        }
        return parts[0];
    }

  return (
    <article class="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-blue-500/20">
      <div class="flex items-start justify-between">
        <div class="flex items-center gap-4">
          <div
            style={{ backgroundColor: color, color: "white" }}
            class={`flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-800 text-sm font-semibold uppercase`}
          >
            {mainWebsiteName(url).slice(0, 2)}
          </div>
          <div>
            <h3 class="text-lg font-semibold">{mainWebsiteName(url)}</h3>
            <p class="text-xs uppercase tracking-wide text-neutral-500">
              {category}
            </p>
          </div>
        </div>
      </div>
      <p class="mt-4 text-sm text-neutral-400">{url}</p>
      <dl class="mt-5 space-y-3 text-sm">
        <div class="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
          <dt class="text-xs uppercase tracking-wide text-neutral-500">
            Username
          </dt>
          <dd class="text-neutral-50">{username}</dd>
        </div>
        <div class="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
          <dt class="text-xs uppercase tracking-wide text-neutral-500">
            Password
          </dt>
          <dd class="flex items-center gap-2 text-neutral-50">
            <span>{passwordVisible ? password : "••••••••"}</span>
            <button
              class="text-xs font-semibold text-blue-400"
              onClick={() => setPasswordVisible(!passwordVisible)}
            >
              {passwordVisible ? "Hide" : "Reveal"}
            </button>
          </dd>
        </div>
      </dl>
    </article>
  );
}
