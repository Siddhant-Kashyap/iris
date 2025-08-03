import { Feed } from '@/features/feed';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Iris
            </h1>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                Home
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                Explore
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                Notifications
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                Profile
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Feed />
          </div>
          
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  What&apos;s happening
                </h3>
                <div className="space-y-3">
                  <div className="text-sm">
                    <p className="text-gray-500 dark:text-gray-400">Trending in Technology</p>
                    <p className="font-medium text-gray-900 dark:text-white">#NextJS</p>
                    <p className="text-gray-500 dark:text-gray-400">12.5K posts</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-500 dark:text-gray-400">Trending</p>
                    <p className="font-medium text-gray-900 dark:text-white">#WebDevelopment</p>
                    <p className="text-gray-500 dark:text-gray-400">8.2K posts</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-500 dark:text-gray-400">Trending in Design</p>
                    <p className="font-medium text-gray-900 dark:text-white">#UXDesign</p>
                    <p className="text-gray-500 dark:text-gray-400">5.1K posts</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Who to follow
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">React</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">@reactjs</p>
                      </div>
                    </div>
                    <button className="px-4 py-1 bg-black dark:bg-white text-white dark:text-black rounded-full text-sm font-medium">
                      Follow
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Vercel</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">@vercel</p>
                      </div>
                    </div>
                    <button className="px-4 py-1 bg-black dark:bg-white text-white dark:text-black rounded-full text-sm font-medium">
                      Follow
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
