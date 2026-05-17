import PropertyCard from './PropertyCard'

const properties = [
  {
    title: '3 BHK Independent House',
    price: 'PKR 1,25,00,000',
    location: 'Sector 14, New District',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=620&auto=format&fit=crop',
  },
  {
    title: '2 BHK Village House',
    price: 'PKR 45,00,000',
    location: 'Green Valley Enclave',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=620&auto=format&fit=crop',
  },
  {
    title: '3 BHK House',
    price: 'PKR 85,00,000',
    location: 'Garden Heights',
    image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=620&auto=format&fit=crop',
  },
  {
    title: '4 BHK House',
    price: 'PKR 2,10,00,000',
    location: 'Palm Avenue',
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=620&auto=format&fit=crop',
  },
  {
    title: '3 BHK House',
    price: 'PKR 95,00,000',
    location: 'Model Residency',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=620&auto=format&fit=crop',
  },
  {
    title: '2 BHK Apartment',
    price: 'PKR 55,00,000',
    location: 'Skyline Towers',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=620&auto=format&fit=crop',
  },
]

export default function RecommendedProperties() {
  return (
    <section id="buyers" className="bg-white px-4 md:px-10 lg:px-[80px] py-20 overflow-hidden">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="text-[32px] md:text-[42px] leading-tight text-[#111111] font-bold text-center select-none mb-12">
          Recommended <br className="sm:hidden" />
          Properties
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {properties.map((property, i) => (
            <PropertyCard key={property.title + i} property={property} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
