import React from 'react';
import { FaEnvelope, FaPhone, FaLinkedin, FaMapMarkerAlt, FaGithub } from 'react-icons/fa';

const Contact = () => {
  
  const contactInfo = [
    {
      id: 1,
      icon: FaEnvelope,
      title: 'Email',
      value: 'Saravia.alberto17@gmail.com',
      link: 'mailto:Saravia.alberto17@gmail.com'
    },
    // {
    //   id: 2,
    //   icon: FaPhone,
    //   title: 'Phone',
    //   value: '+505 8492 1592', 
    //   link: 'tel:+50584921592'
    // },
    {
      id: 3,
      icon: FaLinkedin,
      title: 'LinkedIn',
      value: 'linkedin.com/in/Luis_Saravia',
      link: 'https://www.linkedin.com/in/luis-saravia-645700233/'
    },
    // {
    //   id: 4,
    //   icon: FaMapMarkerAlt,
    //   title: 'Location',
    //   value: 'Managua, Nicaragua',
    //   link: null
    // },
        {
      id: 5,
      icon: FaGithub,
      title: 'GitHub',
      value: 'github.com/LuisSaravia',
      link: 'https://www.github.com/LuisSaravia'
 
    }
  ];

  return (
    <section className="py-20" id="contact">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
            Let's Connect.
          </h2>
          <div className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Contact Info Section */}
          <div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I'm always interested in hearing about new opportunities and projects. 
              Feel free to reach out to me through any of these channels.
            </p>
            
            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.id} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center 
                    group-hover:bg-primary/20 transition-colors">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm">{info.title}</h4>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-gray-400 text-sm hover:text-primary transition-colors"
                          target={info.title === 'Location' ? '_self' : '_blank'}
                          rel={info.title === 'Location' ? '' : 'noopener noreferrer'}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-400 text-sm">{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-gray-800 rounded-lg p-6">
            <form>
              <div className="mb-4">
                <label htmlFor="email" className="text-white block mb-2 text-sm font-medium">
                  Email
                </label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white
                   text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="subject" className="text-white block mb-2 text-sm font-medium">
                  Subject
                </label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white 
                  text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Project idea"
                  required
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="text-white block mb-2 text-sm font-medium">
                  Message
                </label>
                <textarea 
                  id="message" 
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white
                   text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell me about your project..."
                  rows="4"
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/80
                 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;