// "use client";

// import React from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tooltip, ResponsiveContainer, PieChart, Pie } from "recharts";
// import { Users } from "lucide-react";
// import { COLORS } from "@/lib/css-constants";

// export const PieGraph = () => {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle className="flex items-center">
//           <Users className="mr-2" />
//           Most Applied Roles (Last 6 Months)
//         </CardTitle>
//       </CardHeader>
//       <CardContent>
//         <ResponsiveContainer width="100%" height={300}>
//           <PieChart>
//             <Pie
//               data={roleData}
//               cx="50%"
//               cy="50%"
//               labelLine={false}
//               outerRadius={100}
//               fill="#8884d8"
//               dataKey="value"
//               label={({ name, percent }) =>
//                 `${name} ${(percent * 100).toFixed(0)}%`
//               }
//             >
//               {roleData.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </CardContent>
//     </Card>
//   );
// };
