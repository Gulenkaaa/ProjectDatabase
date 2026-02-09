<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { getStudents } from '@/api'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const { data: students } = useQuery({
  queryKey: ['students.list'],
  queryFn: getStudents,
})
</script>

<template>
  <div class="m-8 rounded-md border p-8">
    <div class="text-xl font-bold mb-4">
      Students
    </div>
    <Table>
      <TableCaption>A list of students</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead class="w-[100px]">
            ID
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Group Name</TableHead>
          <TableHead class="text-right">
            Faculty Name
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="student in students" :key="student.student_id">
          <TableCell class="font-medium">
            {{ student.student_id }}
          </TableCell>
          <TableCell>{{ student.first_name }} {{ student.last_name }}</TableCell>
          <TableCell>{{ student.group_name }}</TableCell>
          <TableCell class="text-right">
            {{ student.faculty_name }}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
</template>
