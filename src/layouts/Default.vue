<template>
  <div>
    <header>
      <slot name="header">
        <h1>Welcome!</h1>
      </slot>
    </header>
    <main>
      <slot />
    </main>
    <footer>
      <slot name="footer" />
    </footer>
  </div>
</template>

<script setup>

</script>