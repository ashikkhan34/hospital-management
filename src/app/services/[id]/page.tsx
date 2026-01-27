// src/app/services/[id]/page.tsx
import Breadcrumb from "@/app/components/Breadcrumb";
import Category from "@/app/components/Category";
import { services } from "@/data/ServiceData";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ServiceByCategory({ params }: PageProps) {
  const { id } = await params;

  const filteredServices = services.filter(
    (service) => service.categoryId === id,
  );

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        {" "}
        <Breadcrumb />
      </h1>

      {filteredServices.length === 0 && <p>No services found.</p>}

      <div className="md:flex gap-8">
        <div>
          <Category></Category>
        </div>
        <div>
          {filteredServices.map((service) => (
            <div key={service.id} className=" p-5 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.shortDescription}</p>
              <ul>
                {service.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
