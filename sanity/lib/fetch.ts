import { client } from './client'
import { urlFor } from './image'
import {
  ALL_PRODUCTS_QUERY,
  PRODUCT_BY_SLUG_OR_ID_QUERY,
  CATEGORIES_QUERY,
  REVIEWS_QUERY,
  BLOG_POSTS_QUERY,
  BLOG_POST_BY_SLUG_QUERY,
  AREA_PAGE_BY_SLUG_QUERY,
} from './queries'
import { Product } from '@/app/data/products'

const FALLBACK_IMAGE = "/images/hero-luxury-bouquet.jpg";

/** Build a usable image URL from a Sanity image object (or return fallback). */
function resolveImage(img: any): string {
  if (!img) return FALLBACK_IMAGE;
  // Already a URL string (from coalesce or manual)
  if (typeof img === "string") return img;
  try {
    const url = urlFor(img)?.url();
    if (url) return url;
  } catch { /* ignore */ }
  return FALLBACK_IMAGE;
}

/**
 * Older product descriptions in the CMS still quote delivery as "in 2 to 4
 * hours". Delivery is now within 90 minutes everywhere, so rewrite only those
 * delivery-time phrases (a "deliver..." word must come just before them).
 */
function fixDeliveryTime(text: any): any {
  if (typeof text !== "string") return text;
  return text.replace(
    /(deliver[a-z]*[^.]{0,40}?)\b(?:in|within)\s+\d+(?:\.\d+)?\s*(?:to|–|-)\s*\d+\s*hours?\b/gi,
    "$1within 90 minutes"
  );
}

/**
 * Normalize a fetched product: real image URLs, current delivery time, and no
 * star rating or review count. The per-product rating fields were typed in by
 * hand, not counted from real reviews, so they are not shown or used in schema.
 * Real customer reviews come from the separate review documents.
 */
function normalizeProductImages<T extends { image?: any; gallery?: any; desc?: any; stems?: any; rating?: any; reviewCount?: any }>(p: T): T {
  return {
    ...p,
    image: resolveImage(p.image),
    gallery: Array.isArray(p.gallery) ? p.gallery.map(resolveImage) : p.gallery,
    desc: fixDeliveryTime(p.desc),
    stems: fixDeliveryTime(p.stems),
    rating: undefined,
    reviewCount: 0,
  };
}

export async function getSanityProducts(limit?: number): Promise<Product[]> {
  try {
    const query = limit ? `${ALL_PRODUCTS_QUERY}[0...${limit}]` : ALL_PRODUCTS_QUERY;
    const products = await client.fetch<Product[]>(
      query,
      {},
      { next: { revalidate: 3600 } }
    )
    if (products && products.length > 0) {
      return products.map(normalizeProductImages)
    }
  } catch (err) {
    console.error('Error fetching Sanity products:', err)
  }
  return []
}

export async function getSanityProduct(slugOrId: string): Promise<Product | null> {
  try {
    const product = await client.fetch<Product | null>(
      PRODUCT_BY_SLUG_OR_ID_QUERY,
      { slugOrId },
      { next: { revalidate: 3600 } }
    )
    return product ? normalizeProductImages(product) : null
  } catch (err) {
    console.error(`Error fetching Sanity product ${slugOrId}:`, err)
    return null
  }
}

export interface SanityCategory {
  id: string
  _id: string
  title: string
  name: string
  slug: string
  department?: string
  type?: string
  tagline?: string
  itemCount?: string
  badge?: string
  href?: string
  image: string
  order?: number
}

export async function getSanityCategories(): Promise<SanityCategory[]> {
  try {
    const categories = await client.fetch<SanityCategory[]>(
      CATEGORIES_QUERY,
      {},
      { next: { revalidate: 3600 } }
    )
    if (categories && categories.length > 0) {
      return categories
    }
  } catch (err) {
    console.error('Error fetching Sanity categories:', err)
  }
  return []
}

export interface SanityReview {
  id: string
  _id: string
  name: string
  location?: string
  rating: number
  quote: string
  item?: string
  verified?: boolean
  date?: string
  photo?: string
}

export async function getSanityReviews(): Promise<SanityReview[]> {
  try {
    const reviews = await client.fetch<SanityReview[]>(
      REVIEWS_QUERY,
      {},
      { next: { revalidate: 3600 } }
    )
    if (reviews && reviews.length > 0) {
      return reviews
    }
  } catch (err) {
    console.error('Error fetching Sanity reviews:', err)
  }
  return []
}

export interface SanityBlogPost {
  id: string
  _id: string
  _updatedAt?: string
  title: string
  slug: string
  excerpt: string
  tag: string
  readTime: string
  publishedAt?: string
  date?: string
  author?: string
  image?: string
  body?: any
  faqs?: { question: string; answer: string }[]
  isFeatured?: boolean
}

export async function getSanityBlogPosts(): Promise<SanityBlogPost[]> {
  try {
    const posts = await client.fetch<SanityBlogPost[]>(
      BLOG_POSTS_QUERY,
      {},
      { next: { revalidate: 3600 } }
    )
    if (posts && posts.length > 0) {
      return posts
    }
  } catch (err) {
    console.error('Error fetching Sanity blog posts:', err)
  }
  return []
}

export async function getSanityBlogPost(slug: string): Promise<SanityBlogPost | null> {
  try {
    const post = await client.fetch<SanityBlogPost | null>(
      BLOG_POST_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 3600 } }
    )
    return post
  } catch (err) {
    console.error(`Error fetching Sanity blog post ${slug}:`, err)
    return null
  }
}


export interface SanityAreaPage {
  id: string
  title: string
  slug: string
  areaName: string
  deliveryFee?: string
  deliveryTime?: string
  intro: string
  landmarks?: string[]
  faqs?: { question: string; answer: string }[]
  nearbyAreas?: { name: string; slug: string }[]
  seoTitle?: string
  seoDescription?: string
}

export async function getSanityAreaPage(slug: string): Promise<SanityAreaPage | null> {
  try {
    const page = await client.fetch<SanityAreaPage | null>(
      AREA_PAGE_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 3600 } }
    )
    return page
  } catch (err) {
    console.error(`Error fetching Sanity area page ${slug}:`, err)
    return null
  }
}
