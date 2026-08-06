import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const DB_FILE_PATH = path.join(process.cwd(), "db.json");

export interface Post {
  id: string;
  author: string;
  handle: string;
  username: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  hasImage?: boolean;
  imageUrl?: string;
  avatarUrl?: string;
  likedBy?: string[]; // track usernames who liked this post to enable toggle
  reactions?: Record<string, string>; // map of username -> emoji reaction
}

export interface User {
  name: string;
  username: string;
  handle: string;
  bio: string;
  location: string;
  joined: string;
  followers: number;
  following: number;
  posts: number;
  avatar: string;
  cover: string;
}

export interface Story {
  name: string;
  isOwn: boolean;
  avatarKey: string;
}

export interface Suggestion {
  name: string;
  username: string;
  mutual: string;
  avatar: string;
}

export interface Trending {
  tag: string;
  posts: string;
}

export interface ExplorePost {
  id: string;
  author: string;
  likes: string;
  imageUrl: string;
}

export interface Reel {
  id: string;
  author: string;
  views: string;
  caption: string;
  thumbnail: string;
}

export interface Conversation {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatar: string;
}

export interface Notification {
  id: string;
  type: string;
  user: string;
  text: string;
  time: string;
  avatar: string;
}

export interface Friend {
  name: string;
  username: string;
  mutual: number;
  online: boolean;
  avatar: string;
}

export interface FriendRequest {
  name: string;
  username: string;
  mutual: number;
  avatar: string;
}

export interface Group {
  name: string;
  members: string;
  category: string;
  cover: string;
}

export interface EventItem {
  name: string;
  date: string;
  location: string;
  going: number;
  cover: string;
}

export interface SavedItem {
  title: string;
  type: string;
  author: string;
  thumbnail: string;
}

export interface MarketplaceItem {
  title: string;
  price: string;
  location: string;
  imageUrl: string;
}

export interface DbSchema {
  currentUser: User;
  stories: Story[];
  posts: Post[];
  suggestions: Suggestion[];
  trending: Trending[];
  explorePosts: ExplorePost[];
  reels: Reel[];
  conversations: Conversation[];
  notifications: Notification[];
  friends: Friend[];
  friendRequests: FriendRequest[];
  groups: Group[];
  events: EventItem[];
  savedItems: SavedItem[];
  marketplaceItems: MarketplaceItem[];
  profileDetails: Record<string, User>;
}

// Seed data
const initialData: DbSchema = {
  currentUser: {
    name: "Your Profile",
    username: "you",
    handle: "@you",
    bio: "Building connections one bond at a time ✨",
    location: "San Francisco, CA",
    joined: "March 2026",
    followers: 842,
    following: 356,
    posts: 48,
    avatar: "https://i.pravatar.cc/150?img=12",
    cover: "https://picsum.photos/seed/cover-you/1200/400",
  },
  stories: [
    { name: "Your Story", isOwn: true, avatarKey: "your-story" },
    { name: "Sarah", isOwn: false, avatarKey: "sarah" },
    { name: "Mike", isOwn: false, avatarKey: "mike" },
    { name: "Emma", isOwn: false, avatarKey: "emma" },
    { name: "Alex", isOwn: false, avatarKey: "alex" },
    { name: "Jordan", isOwn: false, avatarKey: "jordan" },
  ],
  posts: [
    {
      id: "1",
      author: "Sarah Chen",
      handle: "@sarahc",
      username: "sarahc",
      time: "2h ago",
      content:
        "Just launched my photography page on Bondly Connect! 📸 Excited to share moments and connect with creative people here.",
      likes: 128,
      comments: 24,
      shares: 8,
      hasImage: true,
      imageUrl: "https://picsum.photos/seed/post-photo/800/600",
      avatarUrl: "https://i.pravatar.cc/150?img=5",
      likedBy: [],
    },
    {
      id: "2",
      author: "Mike Johnson",
      handle: "@mikej",
      username: "mikej",
      time: "5h ago",
      content:
        "Weekend hike was incredible. Nothing beats disconnecting and reconnecting with nature 🏔️ #WeekendVibes",
      likes: 89,
      comments: 12,
      shares: 3,
      hasImage: true,
      imageUrl: "https://picsum.photos/seed/post-hike/800/600",
      avatarUrl: "https://i.pravatar.cc/150?img=11",
      likedBy: [],
    },
    {
      id: "3",
      author: "Emma Wilson",
      handle: "@emmaw",
      username: "emmaw",
      time: "1d ago",
      content:
        "Grateful for this community. Shoutout to everyone who supported my small business launch last week! 🙏",
      likes: 256,
      comments: 41,
      shares: 15,
      hasImage: false,
      avatarUrl: "https://i.pravatar.cc/150?img=9",
      likedBy: [],
    },
  ],
  suggestions: [
    { name: "Alex Rivera", username: "alexr", mutual: "12 mutual friends", avatar: "https://i.pravatar.cc/150?img=15" },
    { name: "Jordan Lee", username: "jordanl", mutual: "8 mutual friends", avatar: "https://i.pravatar.cc/150?img=3" },
    { name: "Mia Patel", username: "miap", mutual: "5 mutual friends", avatar: "https://i.pravatar.cc/150?img=20" },
  ],
  trending: [
    { tag: "#BondlyLaunch", posts: "2.4K posts" },
    { tag: "#WeekendVibes", posts: "890 posts" },
    { tag: "#PhotoOfTheDay", posts: "1.2K posts" },
  ],
  explorePosts: [
    { id: "e1", author: "Creative Studio", likes: "1.2K", imageUrl: "https://picsum.photos/seed/explore-1/600/600" },
    { id: "e2", author: "Travel Diaries", likes: "890", imageUrl: "https://picsum.photos/seed/explore-2/600/600" },
    { id: "e3", author: "Food Lovers", likes: "2.1K", imageUrl: "https://picsum.photos/seed/explore-3/600/600" },
    { id: "e4", author: "Fitness Hub", likes: "654", imageUrl: "https://picsum.photos/seed/explore-4/600/600" },
    { id: "e5", author: "Art Gallery", likes: "1.5K", imageUrl: "https://picsum.photos/seed/explore-5/600/600" },
    { id: "e6", author: "Music Vibes", likes: "987", imageUrl: "https://picsum.photos/seed/explore-6/600/600" },
    { id: "e7", author: "Tech Talk", likes: "432", imageUrl: "https://picsum.photos/seed/explore-7/600/600" },
    { id: "e8", author: "Nature Pics", likes: "3.2K", imageUrl: "https://picsum.photos/seed/explore-8/600/600" },
    { id: "e9", author: "Style Daily", likes: "765", imageUrl: "https://picsum.photos/seed/explore-9/600/600" },
  ],
  reels: [
    { id: "r1", author: "Sarah Chen", views: "12.4K", caption: "Sunset timelapse 🌅", thumbnail: "https://picsum.photos/seed/reel-1/600/900" },
    { id: "r2", author: "Mike Johnson", views: "8.2K", caption: "Trail running tips", thumbnail: "https://picsum.photos/seed/reel-2/600/900" },
    { id: "r3", author: "Emma Wilson", views: "24.1K", caption: "Coffee art tutorial", thumbnail: "https://picsum.photos/seed/reel-3/600/900" },
    { id: "r4", author: "Alex Rivera", views: "5.6K", caption: "Quick guitar riff", thumbnail: "https://picsum.photos/seed/reel-4/600/900" },
  ],
  conversations: [
    { id: "c1", name: "Sarah Chen", lastMessage: "See you at the event!", time: "2m", unread: 2, avatar: "https://i.pravatar.cc/150?img=5" },
    { id: "c2", name: "Design Group", lastMessage: "Mike: Updated the mockups", time: "1h", unread: 0, avatar: "https://i.pravatar.cc/150?img=11" },
    { id: "c3", name: "Jordan Lee", lastMessage: "Thanks for the intro 🙌", time: "3h", unread: 0, avatar: "https://i.pravatar.cc/150?img=3" },
    { id: "c4", name: "Emma Wilson", lastMessage: "Love your latest post!", time: "1d", unread: 1, avatar: "https://i.pravatar.cc/150?img=9" },
  ],
  notifications: [
    { id: "n1", type: "like", user: "Sarah Chen", text: "liked your post", time: "5m ago", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: "n2", type: "follow", user: "Alex Rivera", text: "started following you", time: "1h ago", avatar: "https://i.pravatar.cc/150?img=15" },
    { id: "n3", type: "comment", user: "Mike Johnson", text: 'commented: "Great shot!"', time: "2h ago", avatar: "https://i.pravatar.cc/150?img=11" },
    { id: "n4", type: "event", user: "Bondly Connect", text: "invited you to Community Meetup", time: "1d ago", avatar: "https://i.pravatar.cc/150?img=12" },
  ],
  friends: [
    { name: "Sarah Chen", username: "sarahc", mutual: 24, online: true, avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Mike Johnson", username: "mikej", mutual: 18, online: true, avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Emma Wilson", username: "emmaw", mutual: 12, online: false, avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "Alex Rivera", username: "alexr", mutual: 8, online: false, avatar: "https://i.pravatar.cc/150?img=15" },
  ],
  friendRequests: [
    { name: "Jordan Lee", username: "jordanl", mutual: 6, avatar: "https://i.pravatar.cc/150?img=3" },
    { name: "Mia Patel", username: "miap", mutual: 4, avatar: "https://i.pravatar.cc/150?img=20" },
  ],
  groups: [
    { name: "Photography Enthusiasts", members: "12.4K", category: "Arts", cover: "https://picsum.photos/seed/group-1/400/400" },
    { name: "Startup Founders", members: "8.2K", category: "Business", cover: "https://picsum.photos/seed/group-2/400/400" },
    { name: "Weekend Hikers", members: "3.1K", category: "Outdoors", cover: "https://picsum.photos/seed/group-3/400/400" },
  ],
  events: [
    { name: "Bondly Community Meetup", date: "Jun 15, 2026", location: "San Francisco", going: 128, cover: "https://picsum.photos/seed/event-1/800/400" },
    { name: "Photo Walk Downtown", date: "Jun 22, 2026", location: "Oakland", going: 45, cover: "https://picsum.photos/seed/event-2/800/400" },
    { name: "Tech & Coffee Chat", date: "Jul 1, 2026", location: "Online", going: 89, cover: "https://picsum.photos/seed/event-3/800/400" },
  ],
  savedItems: [
    { title: "10 tips for better photography", type: "Post", author: "Sarah Chen", thumbnail: "https://picsum.photos/seed/saved-1/200/200" },
    { title: "Startup funding guide", type: "Article", author: "Mike Johnson", thumbnail: "https://picsum.photos/seed/saved-2/200/200" },
    { title: "Weekend hiking trails", type: "Post", author: "Emma Wilson", thumbnail: "https://picsum.photos/seed/saved-3/200/200" },
  ],
  marketplaceItems: [
    { title: "Vintage Camera", price: "$120", location: "SF Bay Area", imageUrl: "https://picsum.photos/seed/market-camera/600/600" },
    { title: "Standing Desk", price: "$250", location: "Oakland", imageUrl: "https://picsum.photos/seed/market-desk/600/600" },
    { title: "Yoga Mat (New)", price: "$35", location: "San Jose", imageUrl: "https://picsum.photos/seed/market-yoga/600/600" },
    { title: "Bluetooth Speaker", price: "$45", location: "Berkeley", imageUrl: "https://picsum.photos/seed/market-speaker/600/600" },
  ],
  profileDetails: {
    you: {
      name: "Your Profile",
      username: "you",
      handle: "@you",
      bio: "Building connections one bond at a time ✨",
      location: "San Francisco, CA",
      joined: "March 2026",
      followers: 842,
      following: 356,
      posts: 48,
      avatar: "https://i.pravatar.cc/150?img=12",
      cover: "https://picsum.photos/seed/cover-you/1200/400",
    },
    sarahc: {
      name: "Sarah Chen",
      username: "sarahc",
      handle: "@sarahc",
      bio: "Photographer · Visual storyteller 📸",
      location: "San Francisco, CA",
      joined: "January 2025",
      followers: 1204,
      following: 489,
      posts: 92,
      avatar: "https://i.pravatar.cc/150?img=5",
      cover: "https://picsum.photos/seed/cover-sarah/1200/400",
    },
    mikej: {
      name: "Mike Johnson",
      username: "mikej",
      handle: "@mikej",
      bio: "Hiker · Outdoor enthusiast 🏔️",
      location: "Seattle, WA",
      joined: "October 2024",
      followers: 512,
      following: 618,
      posts: 34,
      avatar: "https://i.pravatar.cc/150?img=11",
      cover: "https://picsum.photos/seed/cover-mike/1200/400",
    },
    emmaw: {
      name: "Emma Wilson",
      username: "emmaw",
      handle: "@emmaw",
      bio: "Small business owner · Community builder",
      location: "Austin, TX",
      joined: "December 2025",
      followers: 2410,
      following: 890,
      posts: 156,
      avatar: "https://i.pravatar.cc/150?img=9",
      cover: "https://picsum.photos/seed/cover-emma/1200/400",
    },
    alexr: {
      name: "Alex Rivera",
      username: "alexr",
      handle: "@alexr",
      bio: "Musician · Creative soul 🎸",
      location: "Brooklyn, NY",
      joined: "February 2026",
      followers: 678,
      following: 450,
      posts: 28,
      avatar: "https://i.pravatar.cc/150?img=15",
      cover: "https://picsum.photos/seed/cover-alex/1200/400",
    },
  },
};

// Database class
class Database {
  private data: DbSchema;

  constructor() {
    this.data = initialData;
    this.load();
  }

  private load() {
    try {
      if (fs.existsSync(DB_FILE_PATH)) {
        const fileContent = fs.readFileSync(DB_FILE_PATH, "utf8");
        this.data = JSON.parse(fileContent);
      } else {
        this.save();
      }
    } catch (error) {
      console.error("Failed to load db.json, using initial state:", error);
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(this.data, null, 2), "utf8");
    } catch (error) {
      console.error("Failed to save db.json:", error);
    }
  }

  public getData(): DbSchema {
    return this.data;
  }

  public getPosts(): Post[] {
    return this.data.posts;
  }

  public addPost(postContent: string, authorName: string, avatarUrl: string): Post {
    const newPost: Post = {
      id: String(Date.now()),
      author: authorName,
      handle: `@you`,
      username: "you",
      time: "Just now",
      content: postContent,
      likes: 0,
      comments: 0,
      shares: 0,
      hasImage: false,
      avatarUrl: avatarUrl,
      likedBy: [],
      reactions: {},
    };
    
    // Add to posts
    this.data.posts.unshift(newPost);
    
    // Update currentUser post count
    this.data.currentUser.posts += 1;
    this.data.profileDetails.you.posts += 1;

    this.save();
    return newPost;
  }

  public toggleLikePost(postId: string, username: string, emoji?: string): Post | null {
    const post = this.data.posts.find((p) => p.id === postId);
    if (!post) return null;

    if (!post.likedBy) {
      post.likedBy = [];
    }

    if (!post.reactions) {
      post.reactions = {};
      // Sync initial reactions from existing likedBy to avoid losing them
      post.likedBy.forEach((u) => {
        post.reactions![u] = "👍";
      });
    }

    const currentReaction = post.reactions[username];

    if (emoji) {
      if (currentReaction === emoji) {
        // Toggle off if clicking the same emoji
        delete post.reactions[username];
      } else {
        // Set new reaction
        post.reactions[username] = emoji;
      }
    } else {
      if (currentReaction) {
        // Toggle off
        delete post.reactions[username];
      } else {
        // Default like
        post.reactions[username] = "👍";
      }
    }

    // Update likedBy list and likes count to keep in sync
    post.likedBy = Object.keys(post.reactions);
    post.likes = post.likedBy.length;

    this.save();
    return post;
  }

  public getProfile(username: string): User | null {
    const profile = this.data.profileDetails[username];
    if (profile) return profile;

    // Create a new on-the-fly profile for other usernames
    const name = username.charAt(0).toUpperCase() + username.slice(1);
    const newProfile: User = {
      name,
      username,
      handle: `@${username}`,
      bio: "Bondly Connect member",
      location: "Unknown",
      avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(username)}`,
      cover: `https://picsum.photos/seed/cover-${encodeURIComponent(username)}/1200/400`,
      joined: "March 2026",
      followers: 12,
      following: 15,
      posts: 0,
    };
    return newProfile;
  }
}

export const db = new Database();
