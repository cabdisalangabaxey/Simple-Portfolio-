  
    tailwind.config = {
      darkMode: "class",
      theme: {
        extend: {
          colors: {
            'ossph-blue': '#1B2954',
            'ossph-dark': '#1B2954',
            'ossph-light': '#1B2954',
            'ossph-pale': '#e6f2f9'
          },
          animation: {
            'gradient': 'gradient 8s ease infinite',
            'float': 'float 6s ease-in-out infinite'
          },
          keyframes: {
            gradient: {
              '0%, 100%': {
                'background-size': '200% 200%',
                'background-position': 'left center'
              },
              '50%': {
                'background-size': '200% 200%',
                'background-position': 'right center'
              }
            },
            float: {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-10px)' }
            }
          }
        }
      }
    };
  