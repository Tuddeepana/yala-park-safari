import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPostLayout } from "@/components/blog/BlogPostLayout";
import { allBlogPosts, getBlogPost } from "@/lib/blog";
import { absUrl, pageHead } from "@/lib/seo";
import {
  blogPostingSchema,
  breadcrumbSchema,
  businessSchema,
  faqPageSchema,
  webPageSchema,
} from "@/data/seo-schemas";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post }) => {
    if (!post) {
      return {
        meta: [
          { title: "Article not found | Yala Park Safari" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }

    const ogImage = post.ogImage
      ? {
          url: absUrl(post.ogImage),
          width: 1200,
          height: 630,
          alt: post.featuredImageAlt,
        }
      : {
          url: absUrl(post.featuredImage),
          width: post.featuredImageWidth,
          height: post.featuredImageHeight,
          alt: post.featuredImageAlt,
        };

    const schemas: object[] = [
      businessSchema(),
      webPageSchema({
        title: post.metaTitle,
        description: post.metaDescription,
        path: post.path,
        dateModified: post.updatedDate,
        primaryImage: post.featuredImage,
      }),
      breadcrumbSchema(["/", "/blog", post.path], post.title),
      blogPostingSchema(post),
      ...(post.faqs.length > 0 ? [faqPageSchema(post.faqs)] : []),
    ];

    return pageHead({
      title: post.metaTitle,
      description: post.metaDescription,
      path: post.path,
      ogType: "article",
      image: ogImage,
      articleMeta: {
        publishedTime: post.publishDate,
        modifiedTime: post.updatedDate,
        section: post.category,
        tags: post.tags,
      },
      schemas,
    });
  },
  component: BlogPostRoute,
});

function BlogPostRoute() {
  const post = Route.useLoaderData();
  const morePosts = allBlogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  return <BlogPostLayout post={post} morePosts={morePosts} />;
}
