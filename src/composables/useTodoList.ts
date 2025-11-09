import { ref } from "vue";

// export const useTodoList = (id: number) => {
// 	const todoList = ref<{ id: number; task: string }[]>([]);
// 	const ls = localStorage.todoList;

// 	// ローカルストレージにtodoListが存在していれば、parseし、
// 	// なければundifindになるためから配列をセットする
// 	todoList.value = ls ? JSON.parse(ls) : [];

// 	const findTodo = todoList.value.find((x) => x.id === id);
// 	const idx = todoList.value.findIndex((x) => x.id === id);

// 	// returnすることでfindTodoを外部から使うことができる
// 	return { findTodo, idx };
// };

export const useTodoList = () => {
	const todoList = ref<{ id: number; task: string }[]>([]);
	const ls = localStorage.todoList;

	// ローカルストレージにtodoListが存在していれば、parseし、
	// なければundifindになるためから配列をセットする
	todoList.value = ls ? JSON.parse(ls) : [];

	// TODOリストからIDを元にTODO情報を取得
	const findById = (id: number) => {
		return todoList.value.find((todo) => todo.id === id);
	};

	// TODOリストからIDを元にそのインデックスを取得
	const findIndexById = (id: number) => {
		return todoList.value.findIndex((todo) => todo.id === id);
	};

	// [追加]ボタン押下時の挙動
	const add = (task: string) => {
		// IDを簡易的にミリ秒で登録する
		const id = new Date().getTime();

		// 配列に入力TODOを格納
		todoList.value.push({ id: id, task: task });

		// ローカルストレージに登録
		localStorage.todoList = JSON.stringify(todoList.value);
	};

	// [編集]ボタンが押下した際の表示処理
	const editId = ref(-1);
	// 編集表示
	const show = (id: number) => {
		const todo = findById(id);
		editId.value = id;
		// todoが取得できればtask、できなければundifinedを返す
		return todo?.task;
	};

	// [変更]ボタンが押下した際の表示処理
	const edit = (task: string) => {
		const todo = findById(editId.value);
		const idx = findIndexById(editId.value);

		if (todo) {
			todo.task = task;
			todoList.value.splice(idx, 1, todo);
			localStorage.todoList = JSON.stringify(todoList.value);
			// 編集モードを解除
			editId.value = -1;
		}
	};

	// [削除]ボタンが押下した際の処理
	const del = (id: number) => {
		const todo = findById(id);
		if (todo) {
			const delMsg = "「" + todo.task + "」を削除しますか？";
			if (!confirm(delMsg)) return;

			const idx = findIndexById(id);
			todoList.value.splice(idx, 1);
			localStorage.todoList = JSON.stringify(todoList.value);
		}
	};

	return { todoList, add, show, edit, del };
};
