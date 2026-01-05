<script setup>
import FoodCard from './FoodCard.vue';
import { ref } from 'vue';
const foods=ref([
  {foodName:"寿司",emoji:"🍣"},
  {foodName:"ハンバーガー",emoji:"🍔"},
  {foodName:"焼肉",emoji:"🍖"},
  {foodName:"ラーメン",emoji:"🍜"},
  {foodName:"焼き魚",emoji:"🐟"},
  ])
  const pickedFoodIndex=ref(0)
  const newFoodIndex=ref(1)

  function pickedFood(index){
      pickedFoodIndex.value=index
      newFoodIndex.value++
  }
</script>

<template>
  <main>
    <h1 class="title">今日何食べる?</h1>
    <FoodCard :foodName="foods[pickedFoodIndex].foodName":emoji="foods[pickedFoodIndex].emoji" @click="pickedFood(pickedFoodIndex)"/>
    <template v-if="newFoodIndex<foods.length">
      <p>VS</p>
    <FoodCard :foodName="foods[newFoodIndex].foodName":emoji="foods[newFoodIndex].emoji" @click="pickedFood(newFoodIndex)"/>
    </template>
  </main>
</template>

<style scoped>
main{
  width: 350px;
  margin: 100px auto;
  text-align: center;
}
.title{
  margin-bottom: 60px;
}
</style>
