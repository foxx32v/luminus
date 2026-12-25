import { useEffect } from "react";
import { useMatrix, useSettingsAdditionally, useSocket, type MatrixType, type PointType } from "../";

export function useMatrixSocket() {
    const { SOCKET_TIMEOUT, EXPERIMENTAL_POINT_MODE } = useSettingsAdditionally()
    const { matrix, isRemote, changedPoint, setPoint, setRemote, setMatrix } = useMatrix();
    const { isConnection, off, emit, on } = useSocket();

    useEffect(() => {
        if (!isConnection || isRemote) {
        isRemote&&setRemote(false)
        return
        }
        const timeOut = setTimeout(() => {
            if ( EXPERIMENTAL_POINT_MODE == 0) { emit('matrix:update', { matrix })
        } else { emit('point:update',  changedPoint)}
        }, SOCKET_TIMEOUT)
        return () => clearTimeout(timeOut);
    }, [matrix, isConnection, changedPoint])

    useEffect(() => {
        if (EXPERIMENTAL_POINT_MODE == 0) {
        on('matrix:update', (data:{matrix:MatrixType})=>{
            if (JSON.stringify(matrix) == JSON.stringify(data.matrix)) return
            setRemote(true)
            setMatrix(data.matrix)
        })}
        else {
            /* Experimental feature */
        on('point:update', (data:PointType)=>{
            if (!data || data == null) return
            setRemote(true)
            setPoint(data)
        })}
        return (() => {off('matrix:update');off('point:update')})
    },[isConnection, isRemote, EXPERIMENTAL_POINT_MODE])

    const animate = (from: MatrixType, to: MatrixType, step:number) => {
        emit('preset:animate', { from, to, step });
    };
    return {animate}
}
