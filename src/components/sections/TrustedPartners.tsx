export default function TrustedPartners() {
  const partners = [
    { icon: 'apartment', label: 'BUILD CORP' },
    { icon: 'factory', label: 'TECH MFG' },
    { icon: 'local_shipping', label: 'FAST LOGISTICS' },
    { icon: 'solar_power', label: 'GREEN ENERGY' },
    { icon: 'warehouse', label: 'VINAKHO' },
  ];

  return (
    <div className="w-full border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">
          Được tin chọn bởi 500+ doanh nghiệp hàng đầu
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="text-2xl font-black text-gray-800 dark:text-gray-200 flex items-center gap-2"
            >
              <span className="material-symbols-outlined">{partner.icon}</span>
              {partner.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
