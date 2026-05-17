import PropertyCard from './PropertyCard'

const properties = [
  {
    title: '3 BHK Independent House',
    price: 'PKR 1,25,00,000',
    location: 'DHA Phase 5, Lahore',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400',
  },
  {
    title: '2 BHK Village House',
    price: 'PKR 45,00,000',
    location: 'Bahria Town, Lahore',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400',
  },
  {
    title: '3 BHK House',
    price: 'PKR 85,00,000',
    location: 'Gulberg III, Lahore',
    image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=400',
  },
  {
    title: '4 BHK House',
    price: 'PKR 2,10,00,000',
    location: 'DHA Phase 6, Lahore',
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=400',
  },
  {
    title: '3 BHK House',
    price: 'PKR 95,00,000',
    location: 'Model Town, Lahore',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400',
  },
  {
    title: '2 BHK Apartment',
    price: 'PKR 55,00,000',
    location: 'Johar Town, Lahore',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
  },
]

export default function RecommendedProperties() {
  return (
    <section id="buyers" className="bg-[#F5F5F5] p-0 m-0 w-full overflow-hidden border-t border-[#E5E5E5]">
      {/* Flush Header banner */}
      <div className="w-full py-8 text-center bg-white border-b border-[#E5E5E5] m-0">
        <h2 className="text-[28px] text-[#1A1A1A] font-bold select-none m-0">
          Recommended Properties
        </h2>
      </div>

      {/* Grid container with internal padding only (no outer spacing) */}
      <div className="w-full p-8 md:p-[60px] max-w-none m-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, i) => (
            <PropertyCard key={property.title + i} property={property} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
