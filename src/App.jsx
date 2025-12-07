import React, { useState } from 'react';
import { 
  Inbox, 
  Package, 
  Users, 
  ShoppingCart, 
  Settings, 
  Search, 
  Filter, 
  CheckCircle2, 
  Phone, 
  Image as ImageIcon, 
  Send, 
  MoreVertical,
  MapPin,
  Home,
  DollarSign,
  FileText,
  ExternalLink,
  Bot,
  MoreHorizontal,
  Plus,
  Layout,
  Maximize2,
  Copy,
  ChevronDown,
  Wand2,
  Sparkles,
  Link,
  Map as MapIcon,
  X,
  MessageSquare,
  UserPlus,
  ChevronRight,
  ChevronUp,
  CreditCard,
  History,
  TrendingUp,
  Mail,
  Zap,
  Download,
  Trash2,
  RefreshCw,
  Search as SearchIcon,
  BarChart3,
  Calendar,
  Bell,
  Slack,
  MessageCircle,
  Play,
  Pause
} from 'lucide-react';
import { conversations } from './data/mockData';

// --- FULFILLMENT PAGE REPLICA COMPONENTS ---

const FulfillmentPageReplica = ({ property, customer }) => {
  const [activeTab, setActiveTab] = useState('nano');

  return (
    <div className="bg-white text-gray-800 font-sans text-xs p-6 flex flex-col gap-6 border-t border-gray-200">
      
      {/* SECTION 1: PROPERTY HEADER & MAP */}
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
           {/* Property Search / Info Header */}
           <div className="flex flex-col gap-3 p-3 bg-white border border-gray-200 rounded shadow-sm">
               <div className="flex gap-2">
                 <input type="text" value={property.id} className="bg-white border border-gray-300 rounded px-2 py-1.5 text-black w-24 font-mono text-xs" readOnly />
                 <button className="bg-gray-100 hover:bg-gray-200 text-black px-3 py-1.5 rounded text-[10px] font-bold border border-gray-300">Search</button>
                 <div className="flex rounded border border-gray-300 overflow-hidden ml-auto">
                    <button className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold">Property</button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold hover:text-black">Custom</button>
                 </div>
               </div>
               
               <div className="pt-2">
                   <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Address</div>
                   <div className="text-lg font-bold text-black leading-tight">{property.address}</div>
                   <div className="text-gray-500 text-xs mt-1">{property.city}, TX 77012</div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                   <div>
                       <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Price</div>
                       <div className="text-sm font-bold text-black">$189,000</div>
                   </div>
                   <div>
                       <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Status</div>
                       <span className="bg-green-100 text-green-700 border border-green-200 px-2 py-0.5 rounded text-[10px] font-bold">For Sale</span>
                   </div>
               </div>

               <div>
                   <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">FastStager Property ID</div>
                   <div className="flex items-center gap-2">
                       <span className="font-mono text-gray-600 text-xs">{property.id}</span>
                       <Copy size={12} className="text-gray-400 hover:text-black cursor-pointer"/>
                   </div>
               </div>

               <div className="flex gap-2 mt-2">
                   <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded text-[10px] font-bold transition-colors">Mark Contacted</button>
                   <button className="flex-1 bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 rounded text-[10px] font-bold transition-colors">Add to Waiting Room</button>
               </div>
           </div>

           {/* US Real Estate Listings Box */}
           <div className="p-3 bg-white border border-gray-200 rounded shadow-sm hidden">
               <div className="flex justify-between items-center mb-2">
                   <span className="text-[10px] font-bold text-gray-400 uppercase">US Real Estate Listings</span>
               </div>
               <div className="flex gap-4 mb-3">
                   <div>
                       <span className="block text-[9px] text-gray-400 uppercase">Listing ID</span>
                       <span className="text-[10px] text-gray-600 font-mono">2989270560 <Copy size={9} className="inline ml-1 opacity-50"/></span>
                   </div>
                   <div>
                       <span className="block text-[9px] text-gray-400 uppercase">Property ID</span>
                       <span className="text-[10px] text-gray-600 font-mono">5829253070 <Copy size={9} className="inline ml-1 opacity-50"/></span>
                   </div>
               </div>
               <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                   <span className="text-gray-400 text-[10px]">Shopify Product</span>
                   <span className="text-gray-400 text-[10px] italic">Not Published</span>
               </div>
               <button className="w-full mt-2 border border-blue-600 text-blue-600 hover:bg-blue-50 py-1.5 rounded text-[10px] font-bold transition-colors">
                   Make Custom Shopify Page
               </button>
           </div>
        </div>

        {/* Right Column: Search + Map */}
        <div className="space-y-4">
             {/* Global Search - HIDDEN */}
             <div className="bg-white border border-gray-200 p-3 rounded shadow-sm hidden">
                <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-black uppercase text-[10px]">Search</span>
                    <label className="flex items-center gap-1 text-[9px] text-gray-500">
                        <input type="checkbox" className="bg-white border-gray-300 rounded-sm" />
                        Search by property ID only
                    </label>
                </div>
                <div className="relative">
                    <input type="text" value={property.id} className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-black text-xs pl-8" readOnly />
                    <SearchIcon size={12} className="absolute left-2.5 top-2.5 text-gray-400" />
                    <X size={12} className="absolute right-8 top-2.5 text-gray-400 cursor-pointer" />
                    <SearchIcon size={12} className="absolute right-2.5 top-2.5 text-gray-400" />
                </div>
                {/* Search Results Mock */}
                <div className="mt-2 space-y-2">
                    <div className="flex justify-between items-center text-[9px] text-gray-400 uppercase border-b border-gray-100 pb-1">
                        <span>Property</span>
                        <span>Status</span>
                    </div>
                    <div className="py-1 flex justify-between items-center">
                         <div>
                             <div className="text-xs font-bold text-black">{property.address}</div>
                             <div className="text-[9px] text-gray-500">Agent: {customer.fullName}</div>
                             <div className="text-[9px] text-gray-500">ID: {property.id}</div>
                         </div>
                         <div className="bg-blue-100 text-blue-600 border border-blue-200 px-1.5 py-0.5 rounded text-[9px]">
                             New Lead
                         </div>
                    </div>
                </div>
             </div>

             {/* Map */}
             <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Location</div>
                <div className="bg-gray-100 border border-gray-200 rounded h-64 relative overflow-hidden group shadow-sm">
                   <div className="absolute inset-0 bg-[url('https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/15/16374/12743.png')] bg-cover opacity-100"></div>
                   <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <MapPin className="text-blue-600 drop-shadow-md" size={32} fill="currentColor" />
                   </div>
                   <div className="absolute bottom-1 right-1 text-[8px] text-gray-500 bg-white/80 px-1 rounded">Leaflet | OpenStreetMap</div>
                </div>
             </div>
        </div>
      </div>

      {/* SECTION 3: AI TOOLS (TABS - MOVED UP) */}
      <div className="bg-white border border-gray-200 rounded overflow-hidden shadow-sm">
         <div className="flex border-b border-gray-200 bg-gray-50">
            <button 
              onClick={() => setActiveTab('nano')}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider ${activeTab === 'nano' ? 'bg-white text-blue-600 border-t-2 border-blue-500' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Nano Banana
            </button>
            <button 
              onClick={() => setActiveTab('flux')}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider ${activeTab === 'flux' ? 'bg-white text-purple-600 border-t-2 border-purple-500' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Flux AI
            </button>
            <button 
              onClick={() => setActiveTab('gpt')}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider ${activeTab === 'gpt' ? 'bg-white text-green-600 border-t-2 border-green-500' : 'text-gray-500 hover:text-gray-700'}`}
            >
              GPT-4o
            </button>
         </div>

         <div className="p-4">
            {activeTab === 'nano' && (
              <div className="space-y-4">
                 <div className="bg-blue-50 border border-blue-200 p-3 rounded">
                    <h4 className="text-blue-600 font-bold mb-1 text-[10px] uppercase">Nano Banana Image Generation</h4>
                    <p className="text-blue-800 leading-relaxed text-[10px]">
                      Generate staged property images using Nano Banana AI. Add SMS Image mode processes new properties, while Fix SMS Image mode handles properties in the waiting room.
                    </p>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">System Prompt</label>
                    <textarea 
                      className="w-full bg-white border border-gray-300 rounded p-2 text-black text-xs h-20 focus:border-blue-500 outline-none"
                      defaultValue="Add furnishings and accessories to this room as an interior designer would do for a real estate staging. Respect doorways and windows..."
                    />
                 </div>

                 <div className="flex gap-2">
                    <button className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded font-bold text-xs uppercase tracking-wide">
                       Generate Image
                    </button>
                    <button className="flex-1 bg-white border border-gray-300 text-gray-600 hover:text-black py-2 rounded font-bold text-xs uppercase tracking-wide">
                       Process 1 Selected
                    </button>
                 </div>
              </div>
            )}
            {activeTab === 'flux' && (
               <div className="text-center py-8 text-gray-500">
                  <Sparkles size={24} className="mx-auto mb-2 opacity-50" />
                  <p>Flux AI Controls Placeholder</p>
               </div>
            )}
            {activeTab === 'gpt' && (
               <div className="text-center py-8 text-gray-500">
                  <Bot size={24} className="mx-auto mb-2 opacity-50" />
                  <p>GPT-4o Controls Placeholder</p>
               </div>
            )}
         </div>
      </div>

      {/* SECTION 4: IMAGES GRID */}
      <div>
         <div className="flex items-center justify-between mb-2">
             <h3 className="font-bold text-black uppercase text-xs">Images</h3>
         </div>
         <div className="bg-white border border-gray-200 rounded p-4 shadow-sm">
             {/* Toolbar */}
             <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                 <div className="flex gap-4 items-center">
                     <span className="text-xs font-bold text-gray-600">Staged JPG Images</span>
                     <label className="flex items-center gap-1 text-[10px] text-gray-500">
                         <input type="checkbox" className="bg-white border-gray-300 rounded-sm" /> Select All
                     </label>
                 </div>
                 <div className="flex gap-2">
                     <button className="bg-gray-100 text-gray-400 px-3 py-1 rounded text-[10px] font-bold cursor-not-allowed">Copy to Download Folder</button>
                     <button className="bg-gray-100 text-gray-400 px-3 py-1 rounded text-[10px] font-bold cursor-not-allowed">Delete Selected Images</button>
                 </div>
             </div>

             <div className="text-xs text-gray-400 italic mb-4">No staged JPG images found</div>

             <h4 className="font-bold text-gray-600 text-xs mb-1">SMS Images (watermarked)</h4>
             <div className="text-xs text-gray-400 italic mb-4">No generated images found</div>

             <h4 className="font-bold text-gray-600 text-xs mb-2">Unstaged Images</h4>
             <div className="grid grid-cols-4 gap-4 mb-6">
                {[1,2,3,4].map(i => (
                  <div key={i} className="aspect-square bg-gray-100 border border-gray-200 relative group">
                      <div className="absolute top-2 left-2 w-4 h-4 bg-white border border-gray-300 rounded-sm"></div>
                      <div className="absolute top-2 right-2 text-gray-400"><Maximize2 size={12}/></div>
                      <img src={property.images[i%3]?.url} className="w-full h-full object-cover p-1" loading="lazy" />
                      <div className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-sm backdrop-blur-sm">{i}</div>
                  </div>
                ))}
             </div>

             <h4 className="font-bold text-gray-600 text-xs mb-2">Other Images</h4>
             <div className="grid grid-cols-4 gap-4">
                {[5,6,7,8].map(i => (
                  <div key={i} className="aspect-square bg-gray-100 border border-gray-200 relative group">
                      <div className="absolute top-2 left-2 w-4 h-4 bg-white border border-gray-300 rounded-sm"></div>
                      <div className="absolute top-2 right-2 text-gray-400"><Maximize2 size={12}/></div>
                      <img src={property.images[i%3]?.url} className="w-full h-full object-cover p-1" loading="lazy" />
                      <div className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-sm backdrop-blur-sm">{i}</div>
                  </div>
                ))}
             </div>
         </div>
      </div>

    </div>
  );
};


// --- SIDEBAR ACCORDION ITEM ---

const PropertyAccordionItem = ({ property, customer, isOpen, onToggle }) => {
  return (
    <div className={`border-b border-gray-300 ${isOpen ? 'bg-white' : 'flex-none'}`}>
       {/* Header */}
       <div 
         className={`px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-gray-100 ${isOpen ? 'bg-[#333] text-white hover:bg-[#333]' : 'bg-white text-[#333]'}`}
         onClick={onToggle}
       >
          <div className="flex items-center gap-3">
            <Home size={16} className={isOpen ? 'text-blue-400' : 'text-gray-400'} />
            <div>
              <div className="text-sm font-bold">{property.address}</div>
              {!isOpen && <div className="text-[10px] opacity-70">Added {property.dateAdded} • {property.city}</div>}
            </div>
          </div>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
       </div>

       {/* Expanded Content (The "Fulfillment Page") */}
       {isOpen && (
         <div className="bg-white">
            <FulfillmentPageReplica property={property} customer={customer} />
         </div>
       )}
    </div>
  );
};

// --- AUTOMATION CARD ---

const AutomationCard = () => {
  const [activeTab, setActiveTab] = useState('schedule');
  const [agentActive, setAgentActive] = useState(false);

  return (
    <div className="bg-white border-t border-gray-300 p-4 shrink-0 shadow-[0_-2px_5px_rgba(0,0,0,0.05)]">
       <div className="flex items-center gap-2 mb-3">
          <Zap size={14} className="text-yellow-500" />
          <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Automation & Sales</h3>
       </div>

       <div className="bg-gray-50 border border-gray-200 rounded overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
             <button 
               onClick={() => setActiveTab('schedule')}
               className={`flex-1 py-2 text-[10px] font-bold flex items-center justify-center gap-1 ${activeTab === 'schedule' ? 'bg-white text-blue-600 border-b-2 border-blue-500' : 'text-gray-500 hover:bg-gray-100'}`}
             >
               <Calendar size={12} /> Schedule
             </button>
             <button 
               onClick={() => setActiveTab('agent')}
               className={`flex-1 py-2 text-[10px] font-bold flex items-center justify-center gap-1 ${activeTab === 'agent' ? 'bg-white text-purple-600 border-b-2 border-purple-500' : 'text-gray-500 hover:bg-gray-100'}`}
             >
               <Bot size={12} /> AI Agent
             </button>
          </div>

          {/* Content */}
          <div className="p-3">
             {activeTab === 'schedule' && (
               <div className="space-y-3">
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] text-gray-600">Follow up on:</span>
                     <div className="bg-white border border-gray-300 rounded px-2 py-1 text-xs flex items-center gap-2 cursor-pointer hover:border-gray-400">
                        Dec 10, 2025 <Calendar size={10} className="text-gray-400" />
                     </div>
                  </div>
                  
                  <div className="space-y-2">
                     <label className="flex items-center gap-2 p-2 border border-gray-200 rounded bg-white cursor-pointer hover:border-blue-300 transition-colors">
                        <div className="w-3 h-3 rounded-full border border-gray-400 flex items-center justify-center"></div>
                        <div className="flex-1">
                           <span className="block text-[10px] font-bold text-gray-700">Send AI SMS</span>
                           <span className="block text-[9px] text-gray-500">"Hey [Name], checking in..."</span>
                        </div>
                        <MessageCircle size={12} className="text-blue-500" />
                     </label>

                     <label className="flex items-center gap-2 p-2 border border-gray-200 rounded bg-white cursor-pointer hover:border-purple-300 transition-colors">
                        <div className="w-3 h-3 rounded-full border border-gray-400 flex items-center justify-center"></div>
                        <div className="flex-1">
                           <span className="block text-[10px] font-bold text-gray-700">Remind in Slack</span>
                           <span className="block text-[9px] text-gray-500">Notify #sales channel</span>
                        </div>
                        <Slack size={12} className="text-purple-500" />
                     </label>
                  </div>

                  <div className="flex items-center gap-2 text-[9px] text-gray-500 bg-yellow-50 p-1.5 rounded border border-yellow-100">
                     <Bell size={10} className="text-yellow-600" />
                     Cancels if customer replies first.
                  </div>
               </div>
             )}

             {activeTab === 'agent' && (
               <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white p-2 border border-gray-200 rounded">
                     <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full animate-pulse ${agentActive ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                        <span className="text-[10px] font-bold text-gray-700">{agentActive ? 'Agent Active' : 'Agent Paused'}</span>
                     </div>
                     <button 
                        onClick={() => setAgentActive(!agentActive)}
                        className={`px-2 py-1 rounded text-[9px] font-bold flex items-center gap-1 ${agentActive ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}
                     >
                        {agentActive ? <><Pause size={8}/> Stop</> : <><Play size={8}/> Start</>}
                     </button>
                  </div>

                  <textarea 
                     placeholder="Give instructions to AI agent (e.g. 'Follow up weekly about the listing on Oak St until they schedule a call')"
                     className="w-full h-16 bg-white border border-gray-300 rounded p-2 text-[10px] text-gray-700 resize-none focus:border-purple-500 outline-none"
                  ></textarea>

                  {agentActive && (
                     <div className="bg-purple-50 border border-purple-100 rounded p-2">
                        <div className="text-[9px] font-bold text-purple-700 mb-1 uppercase">Current Plan</div>
                        <div className="text-[9px] text-purple-600 space-y-1">
                           <div className="flex justify-between">
                              <span>Next Action:</span>
                              <span className="font-bold">SMS on Tuesday</span>
                           </div>
                           <div className="flex justify-between">
                              <span>Goal:</span>
                              <span className="font-bold">Schedule Call</span>
                           </div>
                        </div>
                     </div>
                  )}
               </div>
             )}
          </div>
       </div>
    </div>
  );
};


function App() {
  const [selectedConvId, setSelectedConvId] = useState(1);
  const [activeTab, setActiveTab] = useState('inbox');
  const [messageInput, setMessageInput] = useState('');
  const [expandedPropertyId, setExpandedPropertyId] = useState(null); // Track which property is open

  const selectedConversation = conversations.find(c => c.id === selectedConvId) || conversations[0];
  const customer = selectedConversation.customer;

  // Reset expanded property when customer changes
  React.useEffect(() => {
    setExpandedPropertyId(null);
  }, [selectedConvId]);

  return (
    <div className="flex h-screen bg-[#d4dce8] text-[#333] font-sans overflow-hidden relative selection:bg-blue-200">
      
      {/* COLUMN A: Navigation Sidebar */}
      <div className="w-14 flex flex-col items-center py-4 border-r border-gray-400 bg-gradient-to-b from-[#eff1f5] to-[#dbe2ed] shrink-0 shadow-[inset_-2px_0_5px_rgba(0,0,0,0.05)]">
        <div className="mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded shadow-md flex items-center justify-center border border-blue-800">
            <span className="font-bold text-white text-xs font-serif italic">FS</span>
          </div>
        </div>
        
        <nav className="flex flex-col gap-4 w-full items-center">
          <NavIcon icon={<MessageSquare size={18} />} active={activeTab === 'inbox'} onClick={() => setActiveTab('inbox')} />
          <NavIcon icon={<Mail size={18} />} active={activeTab === 'email'} onClick={() => setActiveTab('email')} />
        </nav>

        <div className="mt-auto flex flex-col gap-4 w-full items-center pb-4">
          <NavIcon icon={<Settings size={18} />} />
        </div>
      </div>

      {/* COLUMN B: Buddy List */}
      <div className="w-72 flex flex-col border-r border-gray-400 bg-[#f5f6f7] shrink-0 shadow-[2px_0_5px_rgba(0,0,0,0.05)] z-10">
        <div className="h-8 bg-gradient-to-b from-[#6d84b4] to-[#3b5998] flex items-center px-2 shadow-sm border-b border-[#2d4373]">
           <span className="text-white font-bold text-xs">Conversations</span>
        </div>
        <div className="p-2 bg-[#e9ebee] border-b border-[#bdc7d8]">
          <div className="flex items-center gap-2 bg-white rounded-sm px-2 py-1 border border-[#bdc7d8] shadow-inner">
            <Search size={14} className="text-gray-500" />
            <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-xs w-full text-black placeholder-gray-500" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
          {conversations.map(conv => (
            <div 
              key={conv.id}
              onClick={() => setSelectedConvId(conv.id)}
              className={`px-3 py-2 border-b border-[#e5e5e5] cursor-pointer hover:bg-[#edf2fa] transition-colors ${selectedConvId === conv.id ? 'bg-[#d8dfea]' : ''}`}
            >
              <div className="flex justify-between items-baseline mb-0.5">
                <div className="flex items-center gap-1.5 truncate">
                  {conv.unread && (
                     <div className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></div>
                  )}
                  <span className={`text-xs font-bold truncate ${conv.unread ? 'text-black' : 'text-[#444]'}`}>
                    {conv.customer.type === 'unknown' ? '(Unknown)' : conv.customer.fullName}
                    <span className="font-normal text-gray-500"> - {conv.customer.phone}</span>
                  </span>
                </div>
                <span className="text-[9px] text-gray-500 shrink-0 ml-1">{conv.timestamp}</span>
              </div>
              <p className={`text-[11px] truncate ${conv.unread ? 'pl-3.5 text-[#333] font-medium' : 'text-gray-500'}`}>
                {conv.lastMessage}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* COLUMN C: Chat */}
      <div className="w-[42%] min-w-[450px] flex flex-col bg-white border-r border-gray-400 z-0 relative">
        {/* Chat Header */}
        <div className="h-10 bg-[#f1f3f6] border-b border-[#d3d6db] flex items-center justify-between px-4 shadow-sm shrink-0">
          <div className="flex items-center gap-2 text-xs">
             <span className="font-bold text-[#3b5998]">{customer.fullName}</span>
             <span className="text-gray-500 text-[10px]">{customer.phone}</span>
             <span className="text-gray-400 mx-1">↔</span>
             <span className="font-bold text-[#333]">FastStager</span>
             <span className="text-gray-500 text-[10px]">{selectedConversation.fsNumber}</span>
          </div>
        </div>
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white font-sans text-sm">
          {selectedConversation.messages.map(msg => (
            <div key={msg.id} className={`flex flex-col ${msg.direction === 'outgoing' ? 'items-end' : 'items-start'}`}>
               <span className="text-[10px] text-gray-500 mb-0.5 px-1">
                 {msg.direction === 'outgoing' ? 'You' : customer.fullName.split(' ')[0]} ({msg.timestamp}):
               </span>
               <div className={`max-w-[80%] rounded-sm px-3 py-1.5 border shadow-sm ${
                 msg.direction === 'outgoing' ? 'bg-[#e1f0fa] border-[#b4d5ef] text-[#333]' : 'bg-[#f5f5f5] border-[#ddd] text-[#333]'
               }`}>
                <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Composer */}
        <div className="h-28 bg-[#f0f2f5] border-t border-[#ccd0d5] flex flex-col shrink-0">
           <div className="h-7 bg-[#e9ebee] border-b border-[#d8dfea] flex items-center px-2 gap-1">
              <ComposerButton icon={<span className="font-bold font-serif text-xs">B</span>} />
              <div className="w-px h-4 bg-gray-400 mx-1"></div>
              <ComposerButton icon={<ImageIcon size={12} />} />
              <ComposerButton icon={<Sparkles size={12} className="text-purple-600"/>} />
           </div>
           <textarea 
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Type message..."
              className="flex-1 bg-white p-2 text-xs text-black border-none outline-none resize-none font-sans"
           />
        </div>
      </div>

      {/* COLUMN D: EXPANDED RIGHT SIDEBAR (Client Dashboard + Fulfillment) */}
      <div className="flex-1 flex flex-col bg-[#e9ebee] min-w-[600px] overflow-y-auto">
        
        {/* Header (Client Info) - Now scrolls with content */}
        <div className="bg-white border-b border-gray-300 p-6 shadow-sm">
             <div className="flex justify-between items-start">
                 <div>
                     <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Name</div>
                     <div className="text-xl font-bold text-black mb-2">{customer.fullName}</div>
                     
                     <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Business Name</div>
                     <div className="text-xs text-gray-600 uppercase mb-2">{customer.summary.brokerage}</div>

                     <div className="grid grid-cols-2 gap-4 mb-2">
                        <div>
                           <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Phone</div>
                           <div className="text-sm text-black flex items-center gap-2">
                               {customer.phone} <Copy size={12} className="text-gray-400 hover:text-black cursor-pointer"/>
                           </div>
                        </div>
                        <div>
                           <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Email</div>
                           <div className="text-sm text-blue-600 hover:underline cursor-pointer flex items-center gap-2">
                               {customer.email || "No email"} <Copy size={12} className="text-gray-400 hover:text-black cursor-pointer"/>
                           </div>
                        </div>
                     </div>
                 </div>

                 <div className="flex flex-col items-end gap-4">
                     <div className={`w-24 h-24 border border-gray-200 flex items-center justify-center text-3xl font-bold text-white shadow-sm ${customer.avatarColor} rounded`}>
                        {customer.initials}
                     </div>
                     
                     {/* Visual Opportunity Score (PitchBook Style) */}
                     <div className="bg-gray-50 border border-gray-200 rounded p-2 w-32">
                        <div className="text-[9px] text-gray-500 font-bold uppercase mb-1 flex justify-between">
                           Opp Score <span>{customer.summary.opportunityScore}</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden flex">
                           <div className="h-full bg-red-400 w-1/3"></div>
                           <div className="h-full bg-yellow-400 w-1/3"></div>
                           <div className="h-full bg-green-400 w-1/3"></div>
                        </div>
                        <div className="relative h-2 mt-1">
                           <div 
                             className="absolute top-0 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-black transform -translate-x-1/2"
                             style={{ left: `${customer.summary.opportunityScore}%` }}
                           ></div>
                        </div>
                     </div>
                 </div>
             </div>
             
             {/* Stats Row */}
             <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200">
                <MiniStat label="Avg Deal Size" value={customer.summary.avgDealSize} />
                <MiniStat label="Deals (YTD)" value={customer.summary.dealsThisYear} />
                <MiniStat label="Deals (Last Yr)" value={customer.summary.dealsLastYear} />
                <MiniStat label="Total Deals" value={customer.summary.priorDeals} />
             </div>

             {/* Interaction History Summary */}
             <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                   <History size={12} className="text-gray-400" />
                   <span className="text-[10px] font-bold text-gray-500 uppercase">Interaction History</span>
                </div>
                <div className="text-xs text-gray-600 flex gap-4">
                   <span><span className="font-bold text-black">{customer.summary.pastInteractions}</span> Total Contacts</span>
                   <span className="text-gray-300">|</span>
                   <span>Last Contact: <span className="font-bold text-black">2 days ago</span></span>
                   <span className="text-gray-300">|</span>
                   <span className="text-green-600 font-bold">Active Subscriber</span>
                </div>
             </div>

             {/* Past Transactions (New Section) */}
             <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2">
                      <DollarSign size={12} className="text-gray-400" />
                      <span className="text-[10px] font-bold text-gray-500 uppercase">Recent Transactions (2 Years)</span>
                   </div>
                   <a href="#" className="text-[10px] text-blue-600 hover:underline flex items-center gap-1">
                      View on Realtor.com <ExternalLink size={10} />
                   </a>
                </div>
                
                {customer.summary.pastTransactions && customer.summary.pastTransactions.length > 0 ? (
                   <div className="border border-gray-200 rounded overflow-hidden">
                      <table className="w-full text-left text-[10px]">
                         <thead className="bg-gray-50 border-b border-gray-200 text-gray-500">
                            <tr>
                               <th className="px-2 py-1.5 font-bold uppercase">Date</th>
                               <th className="px-2 py-1.5 font-bold uppercase">Address</th>
                               <th className="px-2 py-1.5 font-bold uppercase">Price</th>
                               <th className="px-2 py-1.5 font-bold uppercase text-right">Status</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-100">
                            {customer.summary.pastTransactions.slice(0, 3).map((tx) => (
                               <tr key={tx.id} className="hover:bg-gray-50">
                                  <td className="px-2 py-1.5 text-gray-500">{tx.date}</td>
                                  <td className="px-2 py-1.5 font-medium text-black truncate max-w-[120px]">{tx.address}</td>
                                  <td className="px-2 py-1.5 text-gray-600">{tx.price}</td>
                                  <td className="px-2 py-1.5 text-right">
                                     <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                        tx.status === 'Sold' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                     }`}>
                                        {tx.status}
                                     </span>
                                  </td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                      {customer.summary.pastTransactions.length > 3 && (
                         <div className="bg-gray-50 px-2 py-1 text-center border-t border-gray-200 text-[9px] text-gray-500 cursor-pointer hover:text-blue-600 hover:underline">
                            + {customer.summary.pastTransactions.length - 3} more transactions
                         </div>
                      )}
                   </div>
                ) : (
                   <div className="text-xs text-gray-400 italic py-2">No recent transactions found.</div>
                )}
             </div>
        </div>

        {/* PROPERTIES ACCORDION LIST */}
        <div className="flex flex-col bg-gray-200">
           {customer.properties.length > 0 ? (
             customer.properties.map(prop => (
               <PropertyAccordionItem 
                 key={prop.id} 
                 property={prop} 
                 customer={customer}
                 isOpen={expandedPropertyId === prop.id} 
                 onToggle={() => setExpandedPropertyId(expandedPropertyId === prop.id ? null : prop.id)}
               />
             ))
           ) : (
             <div className="flex-1 flex items-center justify-center text-gray-500 italic text-xs">
               No active properties.
             </div>
           )}
           
           {/* Add New Property Button */}
           <div className="p-2 border-t border-gray-300 bg-[#e9ebee] shrink-0">
             <button className="w-full border-2 border-dashed border-gray-400 text-gray-500 hover:border-gray-600 hover:text-gray-700 py-2 rounded font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 transition-colors">
               <Plus size={14} /> Add Property
             </button>
           </div>

           {/* AUTOMATION CARD - Moved inside the scrollable area */}
           <AutomationCard />
        </div>

      </div>

    </div>
  );
}

// Sub-components

const MiniStat = ({ label, value }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[9px] text-gray-500 uppercase font-bold">{label}</span>
    <span className="text-sm font-bold text-[#333] truncate">{value}</span>
  </div>
);

const NavIcon = ({ icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-2 rounded hover:bg-[#bdc7d8] transition-colors ${active ? 'text-[#3b5998] bg-[#d8dfea] shadow-inner' : 'text-[#555]'}`}
  >
    {icon}
  </button>
);

const ComposerButton = ({ icon }) => (
  <button className="px-1.5 py-0.5 text-[#333] hover:bg-[#d8dfea] border border-transparent hover:border-[#999] rounded-sm flex items-center gap-1">
    {icon}
  </button>
);

export default App;
