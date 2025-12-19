const About = () => {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat p-8" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)'}}>
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">About MemeApp</h1>
        
        <div className="space-y-6 text-gray-700">
          <p className="text-lg leading-relaxed">
            Welcome to MemeApp, your ultimate destination for creating and sharing hilarious memes! 
            Our platform makes it easy for anyone to become a meme master.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800"> -Create</h3>
              <p>Upload your favorite images and add custom text to create amazing memes in seconds.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800"> -Share</h3>
              <p>Download your creations and share them with friends across all social media platforms.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800"> -Community</h3>
              <p>Join thousands of meme enthusiasts and discover trending templates and ideas.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800"> -Features</h3>
              <p>Easy-to-use interface, high-quality downloads, and endless creative possibilities.</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-xl font-medium text-gray-800">
              Ready to create your first meme? Get started now!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
