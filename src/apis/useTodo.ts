// src/hooks/useTodos.ts
import {
  fetchTodoLists,
  createTodoList,
  updateTodoList,
  deleteTodoList,
  fetchTodoItems,
  createTodoItem,
  updateTodoItem,
  deleteTodoItem,
  type TodoList,
  type TodoItem,
  fetchTodoListsPage,
  type PaginatedTodoList,
} from "./todo";
import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";

// ------------ TodoLists：查询 ------------ //
export function useTodoLists() {
  return useQuery<TodoList[]>({
    queryKey: ["todo-lists"],
    queryFn: fetchTodoLists,
  });
}

// ------------ TodoList：新增 / 修改 / 删除 ------------ //

export function useCreateTodoList() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodoList,
    onSuccess: () => {
      // ✅ 关键：invalidate，让列表自动刷新
      queryClient.invalidateQueries({ queryKey: ["todo-lists"] });
      queryClient.invalidateQueries({ queryKey: ["todoLists"] });
    },
  });
}

export function useUpdateTodoList() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<Pick<TodoList, "title" | "description">>;
    }) => updateTodoList(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todo-lists"] });
      queryClient.invalidateQueries({ queryKey: ["todoLists"] });
    },
  });
}

export function useDeleteTodoList() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteTodoList(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todo-lists"] });
      queryClient.invalidateQueries({ queryKey: ["todoLists"] });
    },
  });
}

// ------------ TodoItems：查询（按 listId 分 key） ------------ //

export function useTodoItems(listId?: number) {
  return useQuery<TodoItem[]>({
    queryKey: ["todo-items", listId],
    enabled: !!listId, // ❗ 没选就不请求
    queryFn: () => fetchTodoItems(listId!), // listId 一定存在
  });
}

// ------------ TodoItem：新增（简单版） ------------ //

export function useCreateTodoItem(listId?: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodoItem,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todo-items", listId ?? "all"],
      });
    },
  });
}

// ------------ TodoItem：切换完成状态（带乐观更新） ------------ //

export function useToggleTodoItem(listId?: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, is_completed }: { id: number; is_completed: boolean }) =>
      updateTodoItem(id, { is_completed }),

    // ✅ 乐观更新
    onMutate: async ({ id, is_completed }) => {
      const key = ["todo-items", listId ?? "all"];

      await queryClient.cancelQueries({ queryKey: key });

      const previous = queryClient.getQueryData<TodoItem[]>(key);

      queryClient.setQueryData<TodoItem[]>(key, (old) =>
        (old ?? []).map((item) =>
          item.id === id ? { ...item, is_completed } : item
        )
      );

      // 把旧数据传给 onError 回滚用
      return { previous, key };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(ctx.key, ctx.previous);
      }
    },

    onSettled: () => {
      const key = ["todo-items", listId ?? "all"];
      queryClient.invalidateQueries({ queryKey: key });
    },
  });
}

// ------------ TodoItem：删除（也做乐观更新） ------------ //

export function useDeleteTodoItem(listId?: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteTodoItem(id),

    onMutate: async (id: number) => {
      const key = ["todo-items", listId ?? "all"];

      await queryClient.cancelQueries({ queryKey: key });

      const previous = queryClient.getQueryData<TodoItem[]>(key);

      queryClient.setQueryData<TodoItem[]>(key, (old) =>
        (old ?? []).filter((item) => item.id !== id)
      );

      return { previous, key };
    },

    onError: (_err, _id, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(ctx.key, ctx.previous);
      }
    },

    onSettled: () => {
      const key = ["todo-items", listId ?? "all"];
      queryClient.invalidateQueries({ queryKey: key });
      queryClient.invalidateQueries({ queryKey: ["todoItems"] });
      if (listId) {
        queryClient.invalidateQueries({ queryKey: ["todoItems", listId] });
      }
    },
  });
}

// ------------ TodoItem：更新内容（用于编辑） ------------ //
export function useUpdateTodoItemContent(listId?: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, content }: { id: number; content: string }) =>
      updateTodoItem(id, { content }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todo-items", listId ?? "all"],
      });
      queryClient.invalidateQueries({ queryKey: ["todoItems"] });
      if (listId) {
        queryClient.invalidateQueries({ queryKey: ["todoItems", listId] });
      }
    },
  });
}

// ------------ TodoLists：无限滚动版本 ------------ //
export function useInfiniteTodoLists() {
  return useInfiniteQuery({
    queryKey: ["todo-lists", "infinite"],

    // 注意：v5 要自己提供 initialPageParam
    initialPageParam: 1,

    queryFn: ({ pageParam }: { pageParam: number }) => {
      // 这里 pageParam 的类型现在是 number
      return fetchTodoListsPage(pageParam);
    },

    getNextPageParam: (lastPage: PaginatedTodoList, allPages: PaginatedTodoList[]) => {
      if (!lastPage.next) return undefined; // 没有下一页就停
      return allPages.length + 1; // 简单用页号 1,2,3...
    },
  });
}
