export default function CTASection() {
  return (
    <section className="bg-[#5f8676]/5 border-y border-[#5f8676]/10 py-16 dark:bg-[#242628] dark:border-gray-800 mt-8">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="material-symbols-outlined text-4xl text-[#5f8676] mb-4 inline-block">
          connect_without_contact
        </span>
        <h2 className="text-3xl font-bold text-[#131615] dark:text-white mb-4 font-serif">
          Bạn có câu chuyện nghề nghiệp muốn chia sẻ?
        </h2>
        <p className="text-[#6b7b74] dark:text-gray-400 mb-8 max-w-xl mx-auto">
          Hãy đóng góp bài viết của bạn để giúp đỡ cộng đồng người lao động Việt Nam. Chúng tôi luôn hoan nghênh những chia sẻ thực tế và bổ ích.
        </p>
        <button className="bg-[#5f8676] hover:bg-[#4a695d] text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-[#5f8676]/20 transition-all hover:-translate-y-0.5">
          Gửi bài viết ngay
        </button>
      </div>
    </section>
  );
}
