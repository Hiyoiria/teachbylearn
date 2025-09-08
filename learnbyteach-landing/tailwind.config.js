/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			fontFamily: {
				poppins: ['Poppins', 'sans-serif'],
				nunito: ['Nunito', 'sans-serif'],
			},
			spacing: {
				'120': '7.5rem', // 120px
			},
			colors: {
				// LearnbyTeach Design System Colors
				brand: {
					'primary-bg': '#FFFFFF',
					'primary-text': '#1D1D1F',
					'accent-green': '#34C759',
					'accent-yellow': '#FFD60A',
					'border-gray': '#E5E5EA',
					// 清新可爱色彩系统
					'mint-green': '#00D4AA',
					'light-blue': '#5AC8FA',
					'soft-green': '#A8E6CF',
					'cream': '#FFF8E7',
					'soft-gray': '#F2F2F7',
					'quote-bg': '#F0F9FF',
					'quote-border': '#34C759',
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: '#34C759', // Using brand green as primary
					foreground: '#FFFFFF',
				},
				secondary: {
					DEFAULT: '#E5E5EA',
					foreground: '#1D1D1F',
				},
				accent: {
					DEFAULT: '#FFD60A',
					foreground: '#1D1D1F',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}