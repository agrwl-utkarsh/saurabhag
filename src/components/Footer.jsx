export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex justify-end">
        <p className="text-xs text-[#6B7280] text-right">
          &copy; {currentYear} Aastha Bone and Joint Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
