"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase-browser";

function normalizeUrl(input) {
  const trimmed = input.trim();
  if (!trimmed) {
    return "";
  }
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function useBookmarkApp() {
  const [session, setSession] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState("");

  const user = useMemo(() => session?.user ?? null, [session]);
  const tableMissing =
    message.includes("Could not find the table 'public.bookmarks'") ||
    message.includes("schema cache");

  const fetchBookmarksForUser = useCallback(async (userId) => {
    if (!supabase || !userId) {
      return;
    }

    const { data, error } = await supabase
      .from("bookmarks")
      .select("id, title, url, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setBookmarks(data ?? []);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!isMounted) {
        return;
      }

      if (error) {
        setMessage(error.message);
      }

      setSession(data.session);
      setIsLoading(false);
    }

    loadSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    if (!user) {
      setBookmarks([]);
      return;
    }

    fetchBookmarksForUser(user.id);

    const channel = supabase
      .channel(`bookmarks-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchBookmarksForUser(user.id);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchBookmarksForUser, user]);

  async function loginWithGoogle() {
    if (!supabase) {
      return;
    }

    setMessage("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });

    if (error) {
      setMessage(error.message);
    }
  }

  async function logout() {
    if (!supabase) {
      return;
    }

    setMessage("");
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
    }
  }

  async function addBookmark(event) {
    event.preventDefault();

    if (!supabase || !user) {
      return;
    }

    const nextTitle = title.trim();
    const nextUrl = normalizeUrl(url);

    if (!nextTitle || !nextUrl) {
      setMessage("Title and URL are required.");
      return;
    }

    try {
      setIsAdding(true);
      setMessage("");

      const parsedUrl = new URL(nextUrl);

      const { data, error } = await supabase
        .from("bookmarks")
        .insert({
          title: nextTitle,
          url: parsedUrl.toString(),
          user_id: user.id,
        })
        .select("id, title, url, created_at")
        .single();

      if (error) {
        throw error;
      }

      if (data) {
        setBookmarks((prev) => [data, ...prev.filter((item) => item.id !== data.id)]);
      } else {
        fetchBookmarksForUser(user.id);
      }

      setTitle("");
      setUrl("");
    } catch (error) {
      setMessage(error.message ?? "Could not add bookmark.");
    } finally {
      setIsAdding(false);
    }
  }

  async function deleteBookmark(id) {
    if (!supabase) {
      return;
    }

    setMessage("");
    const { error } = await supabase.from("bookmarks").delete().eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));
  }

  return {
    addBookmark,
    bookmarks,
    deleteBookmark,
    isAdding,
    isLoading,
    isSupabaseConfigured,
    loginWithGoogle,
    logout,
    message,
    setTitle,
    setUrl,
    tableMissing,
    title,
    url,
    user,
  };
}
