import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AbOption } from '../shared/ui/ab-card/ab-card';
import { Auth } from './auth';
import { API_URL } from './config';


export interface FeedPost {
  id: number;
  username: string;
  createdAt: string;
  question: string;
  optionA: AbOption;
  optionB: AbOption;
  myVote: 'A' | 'B' | null;
  percentA: number;
  totalVotes: number;
}

interface ApiOption {
  id: number;
  label: 'A' | 'B';
  imageUrl: string | null;
  text: string | null;
  caption: string | null;
}

export interface NewOption {
  label: 'A' | 'B';
  imageUrl: string | null;
  text: string | null;
  caption: string | null;
}

export interface NewPost {
  title: string;
  options: NewOption[];
}

interface ApiPost {
  id: number;
  title: string;
  description: string | null;
  createdAt: string;
  author: { id: string; username: string };
  options: ApiOption[];
  myVote: 'A' | 'B' | null;
  isOwner: boolean;
  results: {
    totalVotes: number;
    A: { count: number; percent: number };
    B: { count: number; percent: number };
  } | null;
}

const VOTER_ID_KEY = 'aorb-voter-id';

function getVoterId(): string {
  let id = localStorage.getItem(VOTER_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VOTER_ID_KEY, id);
  }
  return id;
}

function toOption(option: ApiOption | undefined): AbOption {
  return {
    imageUrl: option?.imageUrl ?? null,
    text: option?.text ?? null,
    caption: option?.caption ?? null,
  };
}

function toFeedPost(post: ApiPost): FeedPost {
  const optionA = post.options.find((option) => option.label === 'A');
  const optionB = post.options.find((option) => option.label === 'B');

  return {
    id: post.id,
    username: `@${post.author.username}`,
    createdAt: post.createdAt,
    question: post.title,
    optionA: toOption(optionA),
    optionB: toOption(optionB),
    myVote: post.myVote,
    percentA: post.results?.A.percent ?? 0,
    totalVotes: post.results?.totalVotes ?? 0,
  };
}

@Injectable({ providedIn: 'root' })
export class PostsApi {
  private http = inject(HttpClient);
  private auth = inject(Auth);

  private headers() {
    const token = this.auth.token();
    return new HttpHeaders({
      'X-Voter-Id': getVoterId(),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    });
  }

  getPosts(): Observable<FeedPost[]> {
    return this.http
      .get<ApiPost[]>(`${API_URL}/posts`, { headers: this.headers() })
      .pipe(map((posts) => posts.map(toFeedPost)));
  }

  getMyPosts(): Observable<FeedPost[]> {
    return this.http
      .get<ApiPost[]>(`${API_URL}/posts/mine`, { headers: this.headers() })
      .pipe(map((posts) => posts.map(toFeedPost)));
  }

  deletePost(postId: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/posts/${postId}`, { headers: this.headers() });
  }

  vote(postId: number, choice: 'A' | 'B'): Observable<FeedPost> {
    return this.http
      .post<ApiPost>(`${API_URL}/posts/${postId}/vote`, { choice }, { headers: this.headers() })
      .pipe(map(toFeedPost));
  }

  unvote(postId: number): Observable<FeedPost> {
    return this.http
      .delete<ApiPost>(`${API_URL}/posts/${postId}/vote`, { headers: this.headers() })
      .pipe(map(toFeedPost));
  }

  uploadImage(file: File): Observable<string> {
    const body = new FormData();
    body.append('image', file);
    return this.http
      .post<{ url: string }>(`${API_URL}/uploads`, body, { headers: this.headers() })
      .pipe(map((response) => response.url));
  }

  createPost(post: NewPost): Observable<FeedPost> {
    return this.http
      .post<ApiPost>(`${API_URL}/posts`, post, { headers: this.headers() })
      .pipe(map(toFeedPost));
  }
}
