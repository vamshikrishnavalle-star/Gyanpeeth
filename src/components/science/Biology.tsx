import { Dna, Heart, Leaf } from 'lucide-react';

export default function Biology() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Biology (UPSC Syllabus)</h2>
      <p className="text-gray-600">Focus on human health, genetics, and biotechnology applications.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-red-50 rounded-xl border border-red-100">
          <Heart className="text-red-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Human Health</h3>
          <p className="text-sm text-gray-600">Diseases, nutrition, immunity, and public health initiatives.</p>
        </div>
        <div className="p-6 bg-green-50 rounded-xl border border-green-100">
          <Leaf className="text-green-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Plant Physiology</h3>
          <p className="text-sm text-gray-600">Photosynthesis, plant hormones, and agricultural applications.</p>
        </div>
        <div className="p-6 bg-purple-50 rounded-xl border border-purple-100">
          <Dna className="text-purple-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Biotechnology</h3>
          <p className="text-sm text-gray-600">Genetics, CRISPR, GMOs, and their ethical/practical implications.</p>
        </div>
      </div>
    </div>
  );
}
