import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx'
import { 
  Home, 
  Map, 
  Play, 
  Users, 
  User, 
  Sun, 
  Navigation, 
  Clock, 
  MapPin, 
  Zap,
  Heart,
  MessageCircle,
  Trophy,
  Mountain,
  Settings,
  Download,
  Bell,
  Shield,
  Camera,
  Route,
  Bookmark,
  Target,
  Gauge
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [isTracking, setIsTracking] = useState(false)
  const [rideStats, setRideStats] = useState({
    speed: 0,
    distance: 0,
    time: 0,
    avgSpeed: 0,
    maxSpeed: 0
  })
  const [currentTime, setCurrentTime] = useState(new Date())

  // Simulate ride tracking
  useEffect(() => {
    let interval
    if (isTracking) {
      interval = setInterval(() => {
        setRideStats(prev => ({
          ...prev,
          speed: Math.floor(Math.random() * 80) + 20,
          distance: prev.distance + 0.1,
          time: prev.time + 1,
          avgSpeed: Math.floor((prev.distance / (prev.time / 3600)) * 10) / 10,
          maxSpeed: Math.max(prev.maxSpeed, prev.speed)
        }))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTracking])

  // Update current time
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const DashboardScreen = () => (
    <div className="p-4 space-y-6 pb-20">
      {/* Weather Widget */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-800 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sun className="h-8 w-8" />
              <div>
                <h3 className="text-lg font-semibold">New York</h3>
                <p className="text-blue-100">Mostly Clear</p>
              </div>
            </div>
            <div className="text-3xl font-bold">72°</div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Start */}
      <Button 
        className="w-full h-16 text-xl font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-2xl"
        onClick={() => {
          setActiveTab('track')
          setIsTracking(true)
        }}
      >
        START RIDE
      </Button>

      {/* Recent Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-gray-900 text-white border-gray-800">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">3.2</div>
            <div className="text-sm text-gray-400">DISTANCE</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 text-white border-gray-800">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">15:09</div>
            <div className="text-sm text-gray-400">DURATION</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 text-white border-gray-800">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">32.5</div>
            <div className="text-sm text-gray-400">AVG SPEED</div>
          </CardContent>
        </Card>
      </div>

      {/* Friend Activity */}
      <div>
        <h3 className="text-lg font-semibold text-orange-500 mb-4">FRIEND ACTIVITY</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src="/api/placeholder/40/40" />
              <AvatarFallback>RF</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-medium">Robert Fox</p>
              <p className="text-sm text-gray-500">completed a ride • 24m ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src="/api/placeholder/40/40" />
              <AvatarFallback>MM</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-medium">Marvin McKinney</p>
              <p className="text-sm text-gray-500">completed a ride • 1h ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const MapScreen = () => (
    <div className="relative h-full bg-gray-900">
      {/* Navigation Header */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4">
        <Card className="bg-orange-500 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Navigation className="h-6 w-6" />
              <div className="flex-1">
                <div className="font-semibold">PROCEED TO</div>
                <div className="text-lg">MAIN ST</div>
              </div>
              <Button size="sm" variant="outline" className="bg-black/20 border-white/30 text-white">
                <Route className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map Controls */}
      <div className="absolute top-20 right-4 z-10 space-y-2">
        <Button size="sm" variant="outline" className="bg-white/90 text-gray-900">
          <Bookmark className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline" className="bg-white/90 text-gray-900">
          <Download className="h-4 w-4" />
        </Button>
      </div>

      {/* Map Placeholder */}
      <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <Map className="h-16 w-16 mx-auto mb-4 text-orange-500" />
          <p className="text-lg">Interactive Map</p>
          <p className="text-sm text-gray-400">Route planning and navigation</p>
        </div>
      </div>

      {/* Distance Indicator */}
      <div className="absolute bottom-20 left-4 z-10">
        <Card className="bg-black/80 text-white border-0">
          <CardContent className="p-3">
            <div className="text-2xl font-bold">96 m</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const TrackingScreen = () => (
    <div className="p-4 space-y-6 pb-20 bg-gray-900 text-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" className="text-orange-500">
          <Navigation className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-xl font-bold text-orange-500">RIDE</h1>
        <div></div>
      </div>

      {/* Speed and Distance */}
      <div className="grid grid-cols-2 gap-6 text-center">
        <div>
          <div className="text-5xl font-bold">{rideStats.speed}</div>
          <div className="text-orange-500 text-lg">km/h</div>
        </div>
        <div>
          <div className="text-5xl font-bold">{rideStats.distance.toFixed(1)}</div>
          <div className="text-orange-500 text-lg">km</div>
        </div>
      </div>

      {/* Start/Stop Button */}
      <div className="flex justify-center">
        <Button
          className={`w-32 h-32 rounded-full text-2xl font-bold ${
            isTracking 
              ? 'bg-red-500 hover:bg-red-600' 
              : 'bg-orange-500 hover:bg-orange-600'
          } text-white`}
          onClick={() => setIsTracking(!isTracking)}
        >
          {isTracking ? 'STOP' : 'START'}
        </Button>
      </div>

      {/* Route Visualization */}
      <div className="h-32 bg-black/50 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Route className="h-8 w-8 mx-auto mb-2 text-orange-500" />
          <p className="text-sm text-gray-400">Route visualization</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-sm text-gray-400">TIME</div>
          <div className="text-2xl font-bold">{formatTime(rideStats.time)}</div>
        </div>
        <div>
          <div className="text-sm text-gray-400">AVG SPEED</div>
          <div className="text-2xl font-bold">{rideStats.avgSpeed}<span className="text-sm">km/h</span></div>
        </div>
        <div>
          <div className="text-sm text-gray-400">MAX SPEED</div>
          <div className="text-2xl font-bold">{rideStats.maxSpeed}<span className="text-sm">km/h</span></div>
        </div>
      </div>

      {/* Emergency Controls */}
      <div className="flex justify-between">
        <Button className="bg-red-600 hover:bg-red-700 text-white px-8">
          SOS
        </Button>
        <Button 
          variant="outline" 
          className={`px-8 ${isTracking ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-300'}`}
        >
          Live Share {isTracking && '●'}
        </Button>
      </div>
    </div>
  )

  const SocialScreen = () => (
    <div className="p-4 space-y-6 pb-20">
      <h2 className="text-2xl font-bold">Friend Activity</h2>
      
      {/* Friend Posts */}
      <div className="space-y-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Avatar>
                <AvatarImage src="/api/placeholder/40/40" />
                <AvatarFallback>J</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold">Jessica</p>
                <p className="text-sm text-gray-500">56 min ago</p>
              </div>
            </div>
            <p className="mb-3">Great ride today!</p>
            <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center mb-3">
              <Camera className="h-12 w-12 text-gray-400" />
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-orange-500">
                <Heart className="h-4 w-4 mr-1" />
                23
              </Button>
              <Button variant="ghost" size="sm" className="text-orange-500">
                <MessageCircle className="h-4 w-4 mr-1" />
                4
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Avatar>
                <AvatarImage src="/api/placeholder/40/40" />
                <AvatarFallback>T</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold">Tyler</p>
                <p className="text-sm text-gray-500">2 hr ago</p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center mb-3">
              <Camera className="h-12 w-12 text-gray-400" />
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-orange-500">
                <Heart className="h-4 w-4 mr-1" />
                23
              </Button>
              <Button variant="ghost" size="sm" className="text-orange-500">
                <MessageCircle className="h-4 w-4 mr-1" />
                4
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Challenges and Group Rides */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Challenges</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Leaderboard</p>
            <div className="flex items-center space-x-2 mt-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">A</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">Anna</p>
                <p className="text-xs text-gray-500">320 mi</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Group Ride</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">A</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">Adam</p>
                <p className="text-xs text-gray-500">This Sunday</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const ProfileScreen = () => (
    <div className="p-4 space-y-6 pb-20">
      {/* User Profile */}
      <div className="text-center">
        <Avatar className="h-20 w-20 mx-auto mb-4">
          <AvatarImage src="/api/placeholder/80/80" />
          <AvatarFallback>PP</AvatarFallback>
        </Avatar>
        <h2 className="text-2xl font-bold">Peter Parker</h2>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <div className="text-2xl font-bold">232</div>
            <div className="text-sm text-gray-500">Rides</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">7,840</div>
            <div className="text-sm text-gray-500">miles</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">56</div>
            <div className="text-sm text-gray-500">hours</div>
          </div>
        </div>
      </div>

      {/* Ride History */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Ride History</h3>
        <div className="space-y-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Route className="h-6 w-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Sunset Ride</p>
                  <p className="text-sm text-gray-500">36 miles • 1h 21m</p>
                </div>
                <p className="text-sm text-gray-500">Apr 11</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Route className="h-6 w-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Coastal Route</p>
                  <p className="text-sm text-gray-500">28 miles • 54m</p>
                </div>
                <p className="text-sm text-gray-500">Apr 3</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Route className="h-6 w-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">City Tour</p>
                  <p className="text-sm text-gray-500">14 miles • 32m</p>
                </div>
                <p className="text-sm text-gray-500">Mar 20</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Achievements</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Trophy className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Mountain className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Target className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Zap className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Settings</h3>
        <div className="space-y-2">
          <Button variant="ghost" className="w-full justify-between">
            <span>Offline Maps</span>
            <Download className="h-4 w-4" />
          </Button>
          <Button variant="ghost" className="w-full justify-between">
            <span>Account</span>
            <User className="h-4 w-4" />
          </Button>
          <Button variant="ghost" className="w-full justify-between">
            <span>Notifications</span>
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="ghost" className="w-full justify-between">
            <span>Privacy</span>
            <Shield className="h-4 w-4" />
          </Button>
          <Button variant="ghost" className="w-full justify-between">
            <span>Help</span>
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <DashboardScreen />
      case 'map':
        return <MapScreen />
      case 'track':
        return <TrackingScreen />
      case 'social':
        return <SocialScreen />
      case 'profile':
        return <ProfileScreen />
      default:
        return <DashboardScreen />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="flex-1">
        {renderScreen()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          <Button
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'home' ? 'text-orange-500' : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('home')}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'map' ? 'text-orange-500' : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('map')}
          >
            <Map className="h-5 w-5" />
            <span className="text-xs">Map</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'track' ? 'text-orange-500' : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('track')}
          >
            <Play className="h-5 w-5" />
            <span className="text-xs">Track</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'social' ? 'text-orange-500' : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('social')}
          >
            <Users className="h-5 w-5" />
            <span className="text-xs">Social</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'profile' ? 'text-orange-500' : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('profile')}
          >
            <User className="h-5 w-5" />
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </nav>
    </div>
  )
}

export default App

