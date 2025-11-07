// Create starfield
        function createStars() {
            const starfield = document.getElementById('starfield');
            for (let i = 0; i < 100; i++) {
                const star = document.createElement('div');
                star.className = 'star';
                star.style.width = Math.random() * 3 + 'px';
                star.style.height = star.style.width;
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 100 + '%';
                star.style.animationDelay = Math.random() * 3 + 's';
                starfield.appendChild(star);
            }
        }

        // Create floating shapes
        function createShapes() {
            const shapesContainer = document.getElementById('shapes');
            const shapeTypes = ['circle', 'square', 'triangle'];
            
            for (let i = 0; i < 10; i++) {
                const shape = document.createElement('div');
                shape.className = `shape ${shapeTypes[Math.floor(Math.random() * shapeTypes.length)]}`;
                shape.style.left = Math.random() * 100 + '%';
                shape.style.top = Math.random() * 100 + '%';
                shape.style.animationDelay = Math.random() * 5 + 's';
                shape.style.animationDuration = (Math.random() * 10 + 10) + 's';
                shapesContainer.appendChild(shape);
            }
        }

        // Particle burst effect
        function createBurst(x, y) {
            const colors = ['#ff0080', '#ff8c00', '#40e0d0', '#9b59b6', '#ffd700'];
            const container = document.createElement('div');
            container.className = 'particle-burst';
            container.style.left = x + 'px';
            container.style.top = y + 'px';
            document.body.appendChild(container);

            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'burst-particle';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                const angle = (Math.PI * 2 * i) / 30;
                const velocity = 100 + Math.random() * 100;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                
                container.appendChild(particle);
            }

            setTimeout(() => container.remove(), 1000);
        }

        // Celebrate with burst
        function celebrateWithBurst() {
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    createBurst(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight * 0.6
                    );
                }, i * 200);
            }
        }

        // Show message
        function showMessage() {
            const messageBox = document.getElementById('messageBox');
            if (messageBox.style.display === 'none' || messageBox.style.display === '') {
                messageBox.style.display = 'block';
                messageBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                messageBox.style.display = 'none';
            }
        }

        // Rainbow effect
        function rainbowEffect() {
            const cards = document.querySelectorAll('.card');
            const colors = ['#ff0080', '#ff8c00', '#40e0d0', '#9b59b6', '#ffd700'];
            
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.background = `linear-gradient(135deg, ${colors[index % colors.length]}, ${colors[(index + 1) % colors.length]})`;
                    card.style.transform = 'scale(1.1) rotate(5deg)';
                    
                    setTimeout(() => {
                        card.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))';
                        card.style.transform = 'scale(1) rotate(0deg)';
                    }, 500);
                }, index * 100);
            });
        }

        // Open gift
        function openGift() {
            createBurst(window.innerWidth / 2, window.innerHeight / 2);
            setTimeout(() => {
                alert('🎁 Surprise! May all your wishes come true, Mahira! 🎁');
            }, 500);
        }

        // Random celebrations
        setInterval(() => {
            if (Math.random() > 0.8) {
                createBurst(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight * 0.4
                );
            }
        }, 3000);

        // Initialize
        createStars();
        createShapes();

        console.log('🎉 Happy Birthday Mahira Noor! 🎉');