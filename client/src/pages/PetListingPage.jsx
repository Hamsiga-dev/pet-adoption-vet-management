// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import api from "../config/api";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// const PetListingPage = () => {
//   const [pets, setPets] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch pet data from the backend
//   useEffect(() => {
//     const fetchPets = async () => {
//       try {
//         const response = await api.get("/pets");
//         setPets(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching pets:", error);
//         setLoading(false);
//       }
//     };

//     fetchPets();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500 mb-4"></div>
//           <p className="text-gray-600">Loading pets...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen bg-gray-50 py-8">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-10">
//             <h1 className="text-4xl font-bold text-green-800 mb-3">Available Pets for Adoption</h1>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Find your perfect furry companion. Give these loving animals a forever home.
//             </p>
//           </div>

//           {pets.length === 0 ? (
//             <div className="text-center py-12 bg-white rounded-lg shadow-sm">
//               <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//               <h3 className="mt-4 text-xl font-medium text-gray-700">No pets available at the moment</h3>
//               <p className="mt-2 text-gray-500">Please check back later for new arrivals.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {pets.map((pet) => (
//                 <div
//                   key={pet._id}
//                   className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
//                 >
//                   <div className="relative">
//                     <img
//                       className="w-full h-56 object-cover"
//                       src={pet.image}
//                       alt={pet.petName}
//                     />
//                     <div className="absolute top-3 left-3 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
//                       {pet.age}
//                     </div>
//                   </div>
//                   <div className="p-5">
//                     <div className="flex justify-between items-start mb-2">
//                       <h2 className="text-xl font-bold text-gray-800">{pet.petName}</h2>
//                       <span className="bg-green-50 text-green-700 text-xs font-medium px-2.5 py-0.5 rounded">
//                         {pet.breed}
//                       </span>
//                     </div>
//                     <p className="text-gray-600 text-sm mb-4 line-clamp-2">{pet.blurb}</p>
//                     <div className="mt-5">
//                       <Link
//                         to={`/adoptions/new/${pet._id}`}
//                         className="w-full inline-flex items-center justify-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200"
//                       >
//                         Adopt {pet.petName}
//                         <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
//                         </svg>
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default PetListingPage;
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Search,
  PawPrint,
  Heart,
  MapPin,
  Calendar,
  Filter,
  ArrowRight,
  Users,
  Shield,
  Clock,
  Star,
  Home,
  CheckCircle,
  ChevronDown,
} from "lucide-react";

const PetListingPage = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await api.get("/pets");
        setPets(response.data);
      } catch (error) {
        console.error("Error fetching pets:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  const filteredPets = pets
    .filter((pet) => {
      const matchesSearch =
        pet.petName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.breed?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter = filter === "all" || pet.type?.toLowerCase() === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.petName.localeCompare(b.petName);
        case "age":
          return (parseInt(a.age) || 0) - (parseInt(b.age) || 0);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-200 rounded-full animate-spin border-t-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading available pets...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <div className="bg-green-700 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Find Your Perfect Companion
              </h1>
              <p className="text-green-100 text-lg mb-8">
                Browse our loving pets waiting for their forever homes. Each one is vaccinated,
                health-checked, and ready to bring joy to your family.
              </p>
              <div className="flex justify-center space-x-6 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-300" />
                  <span>Health Guaranteed</span>
                </div>
                <div className="flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-green-300" />
                  <span>Vaccinated</span>
                </div>
                <div className="flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-green-300" />
                  <span>Loving Care</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="bg-white border-b py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
              {/* Search Section */}
              <div className="flex-1 w-full max-w-2xl">
                <label className="text-sm font-semibold text-green-800 mb-2 flex items-center">
                  <Search className="w-4 h-4 mr-2" />
                  Find Your Companion
                </label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
                  <input
                    type="text"
                    placeholder="Search by name, breed, personality..."
                    className="w-full pl-12 pr-10 py-4 bg-white border border-green-200 rounded-xl focus:ring-3 focus:ring-green-500/30 focus:border-green-500 transition-all duration-200 shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-400 hover:text-green-600 transition"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* Controls Section */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                {/* Sort */}
                <div>
                  <label className="text-sm font-semibold text-green-800 mb-2 flex items-center">
                    <Filter className="w-4 h-4 mr-2" />
                    Sort By
                  </label>
                  <div className="relative">
                    <select
                      className="pl-10 pr-8 py-3.5 bg-white border border-green-200 rounded-xl focus:ring-3 focus:ring-green-500/30 focus:border-green-500 transition-all duration-200 shadow-sm appearance-none min-w-[180px]"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="newest">Newest Arrivals</option>
                      <option value="name">Alphabetical (A-Z)</option>
                      <option value="age">Age (Youngest First)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Results Info */}
            <div className="flex justify-between items-center mt-6">
              <div className="text-gray-600">
                Showing <span className="font-semibold text-green-700">{filteredPets.length}</span> of {pets.length} pets
              </div>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="text-green-600 hover:text-green-700 text-sm font-medium"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Pets Grid */}
        <div className="container mx-auto px-4 py-12">
          {filteredPets.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
              <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                <Heart className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No pets found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || filter !== "all"
                  ? "Try adjusting your search criteria or filters."
                  : "No pets are currently available. Please check back later."
                }
              </p>
              {(searchTerm || filter !== "all") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setFilter("all");
                  }}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Show All Pets
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Grid Header */}
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">
                  Available Pets
                </h2>
                <div className="text-sm text-gray-600">
                  Sorted by {sortBy === "newest" ? "newest" : sortBy === "name" ? "name" : "age"}
                </div>
              </div>

              {/* Pets Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPets.map((pet) => (
                  <div
                    key={pet._id}
                    className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200"
                  >
                    {/* Pet Image */}
                    <div className="relative">
                      <img
                        src={pet.image}
                        alt={pet.petName}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-3 left-3 flex space-x-2">
                        <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                          {pet.sex}
                        </span>
                        <span className="bg-white text-gray-700 text-xs px-2 py-1 rounded-full font-medium">
                          {pet.age}
                        </span>
                      </div>
                    </div>

                    {/* Pet Info */}
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-gray-900">
                          {pet.petName}
                        </h3>
                      </div>

                      <p className="text-green-700 font-medium text-sm mb-2">
                        {pet.breed}
                      </p>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {pet.blurb}
                      </p>

                      <Link
                        to={`/adoptions/new/${pet._id}`}
                        className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition flex items-center justify-center font-medium"
                      >
                        Meet {pet.petName}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Stats Section */}
        <div className="bg-green-50 py-16 border-t border-green-200">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Why Choose Our Pets?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We ensure every pet receives the best care and preparation for their new homes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  icon: Shield,
                  title: "Health Guarantee",
                  description: "All pets are fully vaccinated and health-checked by certified veterinarians."
                },
                {
                  icon: Home,
                  title: "Home Ready",
                  description: "Pets are socialized and prepared for family life with basic training."
                },
                {
                  icon: Clock,
                  title: "Lifetime Support",
                  description: "We provide ongoing support and advice for the lifetime of your pet."
                }
              ].map((item, index) => (
                <div key={index} className="text-center bg-white p-6 rounded-lg shadow-sm border border-green-100">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-green-700 text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Meet Your New Best Friend?
            </h2>
            <p className="text-green-100 mb-8 max-w-2xl mx-auto">
              Join thousands of happy families who found their perfect companion through us.
              Start your adoption journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PetListingPage;