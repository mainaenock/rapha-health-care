export function d1Database(binding) {
  function statement(sql, params) {
    return binding.prepare(sql).bind(...params);
  }

  return {
    first: (sql, ...params) => statement(sql, params).first(),
    all: async (sql, ...params) => (await statement(sql, params).all()).results,
    run: async (sql, ...params) => (await statement(sql, params).run()).meta,
    batch: (queries) => binding.batch(queries.map(([sql, ...params]) => statement(sql, params))),
  };
}
