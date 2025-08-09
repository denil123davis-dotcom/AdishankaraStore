import React from 'react';
import { NotebookPen, GraduationCap, Pen, ShirtIcon } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-subtle text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-light mb-6">
            Your One-Stop
            <span className="font-medium"> Adi Shankara Store</span>
          </h1>
          <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto text-gray-600">
            Everything you need for your academic journey - from notebooks and tutorials to uniforms and stationery
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center group">
              <div className="bg-white rounded-full p-4 w-16 h-16 mx-auto mb-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                <NotebookPen className="h-8 w-8 mx-auto text-gray-700" />
              </div>
              <h3 className="font-medium text-sm text-gray-700">Records & Books</h3>
            </div>
            
            <div className="text-center group">
              <div className="bg-white rounded-full p-4 w-16 h-16 mx-auto mb-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                <GraduationCap className="h-8 w-8 mx-auto text-gray-700" />
              </div>
              <h3 className="font-medium text-sm text-gray-700">Tutorials</h3>
            </div>
            
            <div className="text-center group">
              <div className="bg-white rounded-full p-4 w-16 h-16 mx-auto mb-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                <Pen className="h-8 w-8 mx-auto text-gray-700" />
              </div>
              <h3 className="font-medium text-sm text-gray-700">Stationery</h3>
            </div>
            
            <div className="text-center group">
              <div className="bg-white rounded-full p-4 w-16 h-16 mx-auto mb-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                <ShirtIcon className="h-8 w-8 mx-auto text-gray-700" />
              </div>
              <h3 className="font-medium text-sm text-gray-700">Uniforms</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};