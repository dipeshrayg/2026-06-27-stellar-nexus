class GalaxySimulation {
    constructor(scene) {
        this.scene = scene;
        this.stars = [];
        this.numStars = 1000;
        this.starSpeedMultiplier = 0.05;
        this.starSize = 0.2;
        this.generateStars();
    }

    generateStars() {
        const starGeometry = new THREE.SphereGeometry(this.starSize, 16, 16);
        const starMaterial = new THREE.MeshStandardMaterial({ emissive: 0xffffff, emissiveIntensity: 1.0 });

        for (let i = 0; i < this.numStars; i++) {
            const star = new THREE.Mesh(starGeometry, starMaterial);

            // Randomize position within a spherical volume
            const radius = Math.random() * 50 + 10;
            const theta = Math.random() * 2 * Math.PI; // Random angle in XY plane
            const phi = Math.acos(2 * Math.random() - 1); // Random angle from Z-axis

            star.position.set(
                radius * Math.sin(phi) * Math.cos(theta),
                radius * Math.sin(phi) * Math.sin(theta),
                radius * Math.cos(phi)
            );

            // Store velocity for movement simulation
            star.userData.velocity = {
                x: (Math.random() - 0.5) * this.starSpeedMultiplier,
                y: (Math.random() - 0.5) * this.starSpeedMultiplier,
                z: (Math.random() - 0.5) * this.starSpeedMultiplier
            };

            // Add star to the scene and keep track of it
            this.scene.add(star);
            this.stars.push(star);
        }
    }

    update(timeSpeed) {
        // Update each star's position based on its velocity and timeSpeed
        this.stars.forEach(star => {
            star.position.x += star.userData.velocity.x * timeSpeed;
            star.position.y += star.userData.velocity.y * timeSpeed;
            star.position.z += star.userData.velocity.z * timeSpeed;

            // Wrap stars around if they go too far from the center
            const maxDistance = 60;
            if (star.position.length() > maxDistance) {
                star.position.set(
                    -star.position.x * 0.9,
                    -star.position.y * 0.9,
                    -star.position.z * 0.9
                );
            }
        });
    }

    updateStarSize(size) {
        this.starSize = size;
        this.stars.forEach(star => {
            star.geometry.dispose();
            star.geometry = new THREE.SphereGeometry(this.starSize, 16, 16);
        });
    }
}