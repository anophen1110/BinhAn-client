export interface IFileResponse {
    id: string,
    name: string,
    path: string,
    size: number,
    status: boolean,
    title: string,
    type: string,
    virtualPath: string
    havePermission?: number
}