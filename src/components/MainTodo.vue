<script setup lang="ts">
// Vue のリアクティブ変数（値を変更すると画面が更新される）
import { ref } from "vue";
// useTodoListファイル
import { useTodoList } from "@/composables/useTodoList";

const todo = ref<string | undefined>();
const isEdit = ref(false);
const { todoList, add, show, edit, del } = useTodoList();

const addTodo = () => {
	if (!todo.value) return;
	add(todo.value);
	todo.value = "";
};

const showTodo = (id: number) => {
	todo.value = show(id);
	if (todo.value) {
		isEdit.value = true;
	}
};

const editTodo = () => {
	if (!todo.value) return;
	edit(todo.value);
	isEdit.value = false;
	todo.value = "";
};

const deleteTodo = (id: number) => {
	isEdit.value = false;
	del(id);
};

// // todo は 入力中のテキスト を持つ変数
// const todo = ref("");
// // todoList は 追加した TODO のリスト（配列）
// const todoList = ref<{ id: number; task: string }[]>([]);
// const ls = localStorage.todoList;

// // ローカルストレージにtodoListが存在していれば、parseし、
// // なければ、undifinedになるためから配列をセットする
// todoList.value = ls ? JSON.parse(ls) : [];

// // 初期化処理
// const isEdit = ref(false);
// let editId = -1;

// // [追加]ボタン押下時の挙動
// const addTodo = () => {
// 	// 確認
// 	// console.log(todo.value);
// 	const id = new Date().getTime();

// 	// IDを簡易的にミリ秒で登録する(id管理で重複を防ぐ)
// 	todoList.value.push({ id: id, task: todo.value });
// 	// 配列に入力TODOを格納
// 	// localStorage.todoList = todo.value;
// 	// ローカルストレージに登録
// 	localStorage.todoList = JSON.stringify(todoList.value);
// 	// // 登録後は入力欄を空にする
// 	// todo.value = "";
// };

// // [編集]ボタン押下時の挙動
// // ボタン押下時にtrueに変更する
// const showTodo = (id: number) => {
// 	// TODOリストからIDに一致するTODOを取得
// 	// find関数を利用し、該当するidのオブジェクトを取得する
// 	const findTodo = todoList.value.find((x) => x.id === id);
// 	// // 確認
// 	// console.log(findTodo);

// 	if (findTodo) {
// 		// 取得した要素からtaskを取り出し、入力欄へ表示
// 		todo.value = findTodo.task;
// 		// isEditをtrueに変更する
// 		isEdit.value = true;
// 		// 取得した要素のidをeditIdに代入する
// 		editId = id;

// 		// 確認
// 		console.log(findTodo);
// 		console.log(todo.value);
// 	}
// };

// // [変更]ボタン押下時の挙動
// const editTodo = () => {
// 	// TODOリストからIDに一致するTODOを取得
// 	const findTodo = todoList.value.find((x) => x.id === editId);

// 	// // index付きfor文を使用した際のfor文
// 	// let findTodo2 = undefined;
// 	// for (let i = 0; i <= todoList.value.length; i++) {
// 	// 	const x = todoList.value[i];
// 	// 	if (x.id === editId) {
// 	// 		findTodo2 = x;
// 	// 		break;
// 	// 	}
// 	// }

// 	// TODOリストからIDに一致するインデックスを取得
// 	// 配列の中から指定された要素の順番を返す関数。0からカウントされる。
// 	// 見つからなかったら -1 を返す。
// 	const idx = todoList.value.findIndex((x) => x.id === editId);

// 	// taskを修正後のTODOで置き換え
// 	if (findTodo) {
// 		findTodo.task = todo.value;

// 		// splice関数(開始位置, 削除個数, 追加するもの)
// 		// 配列の idx の位置にある TODO を、新しい findTodo のid内容で置き換える処理。
// 		todoList.value.splice(idx, 1, findTodo);

// 		// localStorageに保存
// 		localStorage.todoList = JSON.stringify(todoList.value);

// 		// 初期値に戻す
// 		isEdit.value = false;
// 		editId = -1;
// 		todo.value = "";
// 	}
// };

// // [削除]ボタン押下時の挙動
// const deleteTodo = (id: number) => {
// 	// 編集中の場合、初期化する
// 	isEdit.value = false;
// 	editId = -1;
// 	todo.value = "";

// 	// const findTodo = todoList.value.find((x) => x.id === id);
// 	// const idx =todoList.value.findIndex((x) => x.id === id);

// 	// 分割代入：findTodo,idx 処理をuseATodoListファイルから読み込む
// 	const { findTodo, idx } = useTodoList(id);

// 	if (findTodo) {
// 		const delMsg = "「" + findTodo.task + "」を削除しますか？";
// 		if (!confirm(delMsg)) return;

// 		todoList.value.splice(idx, 1);
// 		localStorage.todoList = JSON.stringify(todoList.value);
// 	}
// };
</script>

<template>
	<div>
		<input
			type="text"
			class="todo_input"
			v-model="todo"
			placeholder="+ TODOを入力"
		/>
		<button class="btn green" @click="editTodo" v-show="isEdit">変更</button>
		<button class="btn" @click="addTodo" v-show="!isEdit">追加</button>
	</div>

	<div class="box_list">
		<!-- for文：値が変わった際に、処理が動く -->
		<div class="todo_list" v-for="element in todoList" :key="element.id">
			<div class="todo">
				<input type="checkbox" class="check" />
				<label>{{ element.task }}</label>
			</div>
			<div class="btns">
				<!-- <button class="btn green">編</button> -->
				<!-- 編集ボタン -->
				<!-- ボタン押下時のidを取ってくる -->
				<button class="btn green" @click="showTodo(element.id)">編</button>
				<!-- 削除ボタン -->
				<button class="btn pink" @click="deleteTodo(element.id)">削</button>
			</div>
		</div>
	</div>

	<!-- 非表示ラッパーの確認
	<template v-if="isEdit">
		<p>1</p>
		<p>2</p>
	</template>
	<template v-else>
		<p>3</p>
		<p>4</p>
	</template> -->
</template>
<!-- 
v-model="todo" → 入力欄の文字が todo 変数にリアルタイムで反映される

v-for="(example, index) in todoExample"
配列 todoExample の各要素を順番にループ表示
example → 配列の値
index → 配列のインデックス（0,1,2…）
:key="index" → Vue が効率的に再描画できるように識別子を指定
<p>{{ index }}.{{ example }}</p> → 「番号.文字列」を表示

<input>

type="text" → 文字入力欄
v-model="todo" → 入力内容を todo 変数と双方向で同期
入力すると todo.value が更新される
todo.value を変更すると入力欄も自動で変化
placeholder="+ TODOを入力" → 入力欄に薄い文字でヒント表示
<button class="btn" @click="addTodo">追加</button>
@click="addTodo" → クリックしたときに addTodo() 関数を実行
addTodo() は 入力中の TODO を配列に追加してローカルストレージに保存する
-->

<style scoped>
.todo_input {
	width: 250px;
	padding: 6px 8px;
	margin-right: 8px;
	font-size: 18px;
	border: 1px solid #aaa;
	border-radius: 6px;
}

.btn {
	position: relative;
	padding: 6px 8px;
	font-size: 14px;
	color: #fff;
	text-align: center;
	background-color: #03a9f4;
	border: 1px solid #eee;
	border-radius: 6px;
}

.btn:active {
	top: 1px;
}

.box_list {
	display: flex;
	flex-direction: column;
	gap: 4px;
	margin-top: 20px;
}

.todo_list {
	display: flex;
	gap: 8px;
	align-items: center;
}

.todo {
	width: 250px;
	padding: 6px 8px;
	border: 1px solid #ccc;
	border-radius: 6px;
}

.check {
	margin-right: 12px;
	transform: scale(1.6);
}

.btns {
	display: flex;
	gap: 4px;
}

.green {
	background-color: #00c853;
}

.pink {
	background-color: #ff4081;
}
</style>

<!-- scoped：このファイル内の要素にのみ CSS が適用される

MainTodo.vue：Todoの入力・追加・表示などの中身の動作
TODO を入力 → 追加 → リストとして保持する機能 -->
