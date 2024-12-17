<template>
    <nav class="custom-navbar">
        <!-- Customize the structure and layout here -->
        <div class="navbar-container">
            <a href="/" class="navbar-logo">MyLogo</a>
            <ul class="navbar-links">
                <li><a href="/">Home</a></li>
                <li><a href="https://www.baidu.com" target="_blank">Baidu</a></li>
                <!-- Add more links as needed -->
            </ul>
            <div class="navbar-right">
                <!-- Add custom elements like search, login, etc. -->
            </div>
        </div>
    </nav>
</template>

<script>
export default {
    name: 'Navbar',
}
</script>

<style scoped>
.custom-navbar {
    /* Customize the navbar styles here */
    background-color: #42b983;
    color: white;
    padding: 1em 2em;
}

.navbar-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.navbar-logo {
    font-size: 1.5em;
    font-weight: bold;
    text-decoration: none;
    color: white;
}

.navbar-links {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
}

.navbar-links li {
    margin-left: 1em;
}

.navbar-links a {
    color: white;
    text-decoration: none;
}

.navbar-right {
    /* Add styles for right-aligned elements */
}
</style>