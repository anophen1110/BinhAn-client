
// import {Fragment} from "react"
// import {BeTreeEditTable, IBeColumnTable, updateArrayByID} from "be-table-template"
// import {newGuid} from "@utils/Utils"

// // Original array
// const array: any[] = [
//   {
//     id: 'id-111',
//     gui: 'id-111',
//     name: 'name 1',
//     age: 32,
//     parent: null,
//     address: 'address',
//     children: [
//       {
//         id: 'id-222',
//         guid: 'id-222',
//         parent: 'id-111',
//         name: 'name child 1-2',
//         age: 32,
//         address: 'address',
//         children: []
//       },
//       {
//         id: 'id-333',
//         guid: 'id-333',
//         parent: 'id-111',
//         name: 'name child 1-3',
//         age: 32,
//         address: 'address',
//         children: [
//           {
//             id: 'id-1234',
//             guid: 'id-1234',
//             parent: 'id-333',
//             name: 'name child 1-3-1',
//             age: 32,
//             address: 'address',
//             children: []
//           }
//         ]
//       }
//     ]
//   },
//   {
//     id: 'id-444',
//     guid: 'id-444',
//     parent: null,
//     name: 'name 1',
//     age: 32,
//     address: 'address'
//   }
// ]
// //
// // // Object to push
// // const newObj: any = {
// //   id: 'id-123123',
// //   name: 'name tesst',
// //   age: 32,
// //   parent: 'id-111',
// //   address: 'address'
// // }
// //
// // // ID before which to push the new object
// // const idBefore = 'id-222'
// //
// // // Find the index of the object before which to push newObj
// // const index = array.findIndex(obj => obj.id === idBefore)
// //
// // // Push newObj into the array at the calculated index
// // array.splice(index, 0, newObj)
// //
// // // Update children of the object with parent 'id-111'
// // const parentObj: any = array.find(obj => obj.id === 'id-111')
// // if (parentObj) {
// //   parentObj.children.push(newObj)
// // }
// //
// // console.log(array)

// const findItemById = (array: any, id: string) =>  {
//   for (let i = 0; i < array.length; i++) {
//     const item = array[i]
//     if (item.id === id) {
//       return item
//     }
//     if (item.children && item.children.length > 0) {
//       const foundInChildren: any = findItemById(item.children, id)
//       if (foundInChildren) {
//         return foundInChildren
//       }
//     }
//   }
//   return null
// }

// const itemId1234 = findItemById(array, 'id-333')

// if (itemId1234 && !itemId1234.children) {
//   // const newItem =
// }

// console.log(itemId1234)


// const Test = () => {


//   const dataSource = [
//     {
//       id: 'id-111',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       parent: null,
//       address: 'address',
//       address1: 'address 1 be-table-cell-ellipsis be-table-cell-ellipsis be-table-cell-ellipsis',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6',
//       children: [
//         {
//           id: 'id-222',
//           // guid: newGuid(),
//           parent: 'id-111',
//           name: 'name child 1-2',
//           age: 32,
//           address: 'address',
//           address1: 'address 1',
//           address2: 'address 2',
//           address3: 'address 3',
//           address4: 'address 4',
//           address5: 'address 5',
//           address6: 'address 6',
//           children: []
//         },
//         {
//           id: 'id-333',
//           // guid: newGuid(),
//           parent: 'id-111',
//           name: 'name child 1-3',
//           age: 32,
//           address: 'address',
//           address1: 'address 1',
//           address2: 'address 2',
//           address3: 'address 3',
//           address4: 'address 4',
//           address5: 'address 5',
//           address6: 'address 6',
//           children: [
//             {
//               id: 'id-1234',
//               // guid: newGuid(),
//               parent: 'id-333',
//               name: 'name child 1-3-1',
//               age: 32,
//               address: 'address',
//               address1: 'address 1',
//               address2: 'address 2',
//               address3: 'address 3',
//               address4: 'address 4',
//               address5: 'address 5',
//               address6: 'address 6',
//               children: []
//             }
//           ]
//         }
//       ]
//     },
//     {
//       id: 'id-444',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: 'id-555',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: 'id-666',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: 'id-777',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: 'id-888',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: 'id-999',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: 'id-100010',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '11',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '12',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '13',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '14',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '15',
//       guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '16',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '17',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '18',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '19',
//       // guid: newGuid(),
//       name: 'name 1',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     },
//     {
//       id: '20',
//       // guid: newGuid(),
//       name: 'name end',
//       age: 32,
//       address: 'address',
//       address1: 'address 1',
//       address2: 'address 2',
//       address3: 'address 3',
//       address4: 'address 4',
//       address5: 'address 5',
//       address6: 'address 6'

//     }
//   ]


//   const columnsTable: IBeColumnTable[] = [
//     {
//       field: 'name',
//       headerText: 'name',
//       fixedType: 'left',
//       editEnable: true,
//       editType: 'text',
//       width: 200,
//       // minWidth: 300,
//       maxWidth: 250
//     },
//     {
//       field: 'address',
//       headerText: 'address',
//       editEnable: true,
//       width: 100,
//       editType: 'select',
//       editSelectSettings: {
//         fieldValue: 'key',
//         options: [
//           {
//             value: '1',
//             label: 'Viet nam',
//             number: 50,
//             district: 'Ha noi'
//           },
//           {
//             value: '12',
//             label: 'Viet nam 2',
//             number: 60,
//             district: 'Ha noi 2'
//           }
//         ]
//       }
//     },
//     {
//       field: 'age',
//       headerText: 'age',
//       fixedType: 'left',
//       editEnable: true,
//       width: 100,
//       // minWidth: 300,
//       maxWidth: 250
//     },
//     {
//       field: 'address1',
//       headerText: 'address 1',
//       width: 100,
//       minWidth: 100,
//       maxWidth: 250
//     },
//     {
//       field: 'address2',
//       headerText: 'address 2',
//       width: 100
//     },
//     {
//       field: 'address3',
//       headerText: 'address 3',
//       width: 100
//     },
//     {
//       field: 'address4',
//       headerText: 'address 4',
//       width: 100
//     },
//     {
//       field: 'address5',
//       headerText: 'address 5',
//       // width: 100,
//       fixedType: 'right'

//     },
//     {
//       field: 'address6',
//       headerText: 'address 6',
//       // width: 100,
//       fixedType: 'right'
//     }
//   ]

//   const dataSourceChange = (val: any) => {
//     console.log(val)
//   }

//   const defaultValue = {
//     name: 'test',
//     age: 0,
//     address: '',
//     address1: '',
//     address2: '',
//     address3: '',
//     address4: '',
//     address5: '',
//     address6: ''
//   }
//   const newItem = {
//     id: 'id-345345345',
//     guid: 'id-345345345',
//     name: 'name child 1-3-1-5555',
//     age: 32,
//     address: 'address new',
//     children: []
//   }
//   const handleAddChild = () => {
//     const currentRow = {
//       id: 'id-1234',
//       guid: 'id-1234',
//       parent: 'id-333',
//       name: 'name child 1-3-1',
//       age: 32,
//       address: 'address',
//       children: []
//     }
//     if (!currentRow.children || currentRow.children.length === 0) {
      
//       const newObj = {
//         ...currentRow,
//         children: [{...newItem, parent: currentRow.id, guid: 'guid-12312312312312312'}]
//       }
//       console.log('newObj', newObj)
//       const rs = updateArrayByID(array, newObj)

//       console.log('erwerewrwer: ', rs)
     
//     } else {
      
//     }

//     console.log(currentRow)
//   }
  
//   const handleAddBefore = () => {
//     const currentRow = {
//       // id: 'id-1234',
//       // guid: 'id-1234',
//       // parent: 'id-333',
//       // name: 'name child 1-3-1',
//       // age: 32,
//       // address: 'address',
//       // children: []
//       id: 'id-444',
//       guid: 'id-444',
//       parent: null,
//       name: 'name 1',
//       age: 32,
//       address: 'address'
//     }
//     if (!currentRow.parent) {
//       const index = array.findIndex(obj => obj.guid === currentRow.guid)
//       console.log(index)
//       array.splice(index, 0, {...defaultValue, id: 'test-12312312', guid: 'test-12312312', parent: null})

//       // const rs = updateArrayByID(array, {...item, children})
//       console.log('newArray2', array)
//     } else {
//       const item = findItemById(array, currentRow.parent)
//       const children: any[] = item.children
//       const index = children.findIndex(obj => obj.guid === currentRow.guid)
//       children.splice(index, 0, {...defaultValue, id: 'test-12312312', guid: 'test-12312312', parent: currentRow.parent})
//       const rs = updateArrayByID(array, {...item, children})
//       console.log('newArray', rs)
//     }
//   }


//   const handleAddAfter = () => {
//     const currentRow = {
//       id: 'id-1234',
//       guid: 'id-1234',
//       parent: 'id-333',
//       name: 'name child 1-3-1',
//       age: 32,
//       address: 'address',
//       children: []
//     }
//     if (!currentRow.parent) {
//       const index = array.findIndex(obj => obj.guid === currentRow.guid)
//       console.log(index)
//       array.splice(index + 1, 0, {...defaultValue, id: 'test-12312312', guid: 'test-12312312', parent: null})

//       // const rs = updateArrayByID(array, {...item, children})
//       console.log('newArray2', array)
//     } else {
//       const item = findItemById(array, currentRow.parent)
//       const children: any[] = item.children
//       console.log('item', item)
//       console.log('children', children)
//       const index = children.findIndex(obj => obj.guid === currentRow.guid)
//       console.log('index', index)
//       children.splice(index + 1, 0, {...defaultValue, id: 'test-12312312', guid: 'test-12312312', parent: currentRow.parent})
//       const rs = updateArrayByID(array, {...item, children})

//       console.log('newArray', rs)
//     }

//   }

//   return (
//     <Fragment>

//       <button onClick={handleAddBefore}>them been tren</button>
//       <button onClick={handleAddAfter}>them been duoi</button>
//       <button onClick={handleAddChild}>them cap con</button>

//       <BeTreeEditTable
//         dataSource={dataSource}
//         columns={columnsTable}
//         dataSourceChange={dataSourceChange}
//         showBottomToolbar={true}
//         defaultValue={defaultValue}
//         expandColumn={1}
//         selectEnable
//         allowSorting={true}
//         allowFiltering={true}
//         gridLines={'Both'}
//       />

//     </Fragment>
//   )
// }
const Test = () => {
    
}
export default Test