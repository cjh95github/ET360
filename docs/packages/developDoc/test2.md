# test2

hello: world
---

<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

## Markdown Content

The count is: {{ count }}

<button :class="$style.button" @click="count++">Increment</button>

## More docs

## More docs2

## More docs3

## More docs4

## More docs5

## More docs6

## More docs7

<style module>
.button {
  color: #FFFFFF;
  font-weight: bold;
  padding: 8px;
  background-color: green;
  border-radius: 4px;
  border: 1px solid #CCCCCC;
}
</style>