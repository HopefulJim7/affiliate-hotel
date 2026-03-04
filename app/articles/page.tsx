import { Button } from "@/components/ui/button";

export default function ArticlesPage() {
  const articles = [
    {
      title: "Top 5 Hotels in Nairobi for Business Travelers",
      excerpt: "Explore luxury and convenience in the heart of the city.",
      link: "#",
    },
    {
      title: "Budget-Friendly Stays Near Nairobi Airport",
      excerpt: "Save money without sacrificing comfort.",
      link: "#",
    },
    {
      title: "Weekend Escapes from Nairobi",
      excerpt: "Discover quick getaways perfect for a short recharge.",
      link: "#",
    },
  ];

  return (
    <main className="bg-white text-blue-900 min-h-screen px-4 py-12">
      <section className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center">Travel Articles</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition transform hover:scale-[1.02]"
            >
              <h3 className="text-xl font-bold mb-2">{article.title}</h3>
              <p className="text-sm text-gray-800 mb-4">{article.excerpt}</p>
              <a href={article.link}>
                <Button
                  variant="default"
                  className="bg-[#1E90FF] text-white hover:bg-blue-600 transition duration-300 hover:scale-105"
                >
                  Read More
                </Button>
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}