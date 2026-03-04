export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white text-center py-6 mt-12 text-sm">
      <p>&copy; {new Date().getFullYear()} Global Hotel Affiliate. All rights reserved.</p>
      <p className="text-xs mt-1">
        This site contains affiliate links. We may earn a commission at no extra cost to you.
      </p>
    </footer>
  );
}