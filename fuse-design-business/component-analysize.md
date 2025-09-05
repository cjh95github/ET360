# Lib Stats API 接口文档

## 基础信息

**基础路径:** `/api/lib-stats`

**响应格式:** JSON

---

### 1. 注册组件统计数据

**接口地址:** `POST /api/lib-stats/registry`

**功能描述:** 注册项目的组件库使用统计数据

**请求参数:**
```json
{
  "projectName": "string",      // 项目名称，必填
  "libName": "string",          // 组件库名称，必填
  "libVersion": "string",       // 组件库版本，必填
  "libSize": "number",          // 组件库大小，必填
  "libUsages": "number",        // 使用次数，必填
  "detail": "object"            // 详细信息，必填
}
```

**响应参数:**
```json
{
  "success": true,
  "message": "注册成功"
}
```

---

### 2. 获取所有项目列表

**接口地址:** `GET /api/lib-stats/getAllProjects`

**功能描述:** 获取所有不重复的项目名称列表，支持按组件库名称过滤

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| libName | string | 否 | 组件库名称，用于过滤使用了指定组件库的项目 |

**响应参数:**
```json
{
  "success": true,
  "data": ["project1", "project2", "project3"]
}
```

---

### 3. 获取所有项目的组件库使用情况

**接口地址:** `GET /api/lib-stats/getAllProjectsLibUsages`

**功能描述:** 获取所有项目的组件库使用情况，按项目名称分组，重复的取最新的一条

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| libName | string | 否 | 组件库名称，用于过滤 |

**响应参数:**
```json
{
  "success": true,
  "data": [
    {
      "projectName": "string",
      "libUsages": "number",
      "createAt": "string"
    }
  ]
}
```

---

### 4. 获取所有项目的数据

**接口地址:** `GET /api/lib-stats/getAllProjectsData`

**功能描述:** 获取所有项目的数据，按项目名称分组，重复的取最新的一条

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| libName | string | 否 | 组件库名称，用于过滤 |

**响应参数:**
```json
{
  "success": true,
  "data": [
    {
      "projectName": "string",
      "libName": "string",
      "libVersion": "string",
      "libSize": "number",
      "libUsages": "number",
      "createAt": "string",
      "detail": "string"
    }
  ]
}
```

---

### 5. 获取单个项目的数据

**接口地址:** `GET /api/lib-stats/getProjectData`

**功能描述:** 获取单个项目的数据，支持分页

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| projectName | string | 是 | 项目名称 |
| limit | number | 否 | 分页限制，默认10 |
| offset | number | 否 | 分页偏移，默认0 |

**响应参数:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "projectName": "string",
      "libName": "string",
      "libVersion": "string",
      "libSize": "number",
      "libUsages": "number",
      "createAt": "string",
      "detail": "string"
    }
  ]
}
```

---

### 6. 获取单个项目的组件库使用情况

**接口地址:** `GET /api/lib-stats/getProjectLibUsages`

**功能描述:** 获取单个项目的组件库使用情况

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| projectName | string | 是 | 项目名称 |
| libName | string | 否 | 组件库名称，用于过滤 |

**响应参数:**
```json
{
  "success": true,
  "data": [
    {
      "projectName": "string",
      "libUsages": "number",
      "createAt": "string"
    }
  ]
}
```

---

### 7. 获取单个项目的详细数据

**接口地址:** `GET /api/lib-stats/getProjectDetail`

**功能描述:** 获取单个项目的所有详细数据

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| projectName | string | 是 | 项目名称 |

**响应参数:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "projectName": "string",
      "libName": "string",
      "libVersion": "string",
      "libSize": "number",
      "libUsages": "number",
      "createAt": "string",
      "detail": "string"
    }
  ]
}
```

---

### 8. 根据组件库名称获取所有项目最近一次提交的统计数据

**接口地址:** `GET /api/lib-stats/getLatestStatsByLibName`

**功能描述:** 根据指定的组件库名称，获取所有使用该组件库的项目的最近一次提交的统计数据

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| libName | string | 是 | 组件库名称 |

**响应参数:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",               // 记录ID
      "projectName": "string",      // 项目名称
      "createAt": "string",         // 创建时间
      "libName": "string",          // 组件库名称
      "libVersion": "string",       // 组件库版本
      "libSize": "number",          // 组件库大小
      "libUsages": "number",        // 使用次数
      "detail": "string"            // 详细信息（JSON字符串）
    }
  ]
}
```

---

### 9. 获取组件库的所有组件信息

**接口地址:** `GET /api/lib-stats/getLibComponents`

**功能描述:** 获取指定组件库的所有组件信息，支持时间范围过滤，默认查询最近3个月的数据

**请求参数:**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| libName | string | 是 | 组件库名称 |
| startDate | string | 否 | 开始时间，格式：YYYY-MM-DD，默认为3个月前 |
| endDate | string | 否 | 结束时间，格式：YYYY-MM-DD，默认为当前时间 |
| limit | number | 否 | 分页限制，默认10 |
| offset | number | 否 | 分页偏移，默认0 |

**响应参数:**
```json
{
  "success": true,
  "data": {
    "list": [
      {
        "id": "number",
        "projectName": "string",
        "libName": "string",
        "libVersion": "string",
        "libSize": "number",
        "libUsages": "number",
        "createAt": "string",
        "detail": "string"
      }
    ],
    "total": "number",
    "timeRange": {
      "startDate": "string",
      "endDate": "string"
    }
  }
}
```

---

## 错误响应格式

所有接口在出现错误时，都会返回以下格式的响应：

```json
{
  "success": false,
  "message": "错误信息描述",
  "code": "错误代码（可选）"
}
```

## 注意事项

1. 所有时间字段均为 ISO 8601 格式的字符串
2. `detail` 字段存储的是 JSON 字符串，需要解析后使用
3. 分页参数 `limit` 和 `offset` 仅在支持分页的接口中有效
4. `libName` 过滤参数为可选，不传则返回所有数据
5. 新增的 `getLatestStatsByLibName` 接口使用 SQL 查询优化，确保每个项目只返回最新的一条记录
6. `getLibComponents` 接口支持时间范围查询，默认查询最近3个月的数据，时间格式为 YYYY-MM-DD
7. `getAllProjects` 接口新增 `libName` 参数支持，可按组件库名称过滤项目列表
