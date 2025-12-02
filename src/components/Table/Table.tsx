import Entry from "../Entry/Entry"

const Table = () => {
    return(
    <table>
        <tr>
            <th>Rank</th>
            <th>Manufacturer</th>
            <th>Model Name</th>
            <th>Up Votes</th>
            <th>Down Votes</th>
            <th>Net Votes</th>
            <th>Total Votes</th>
            <th>Vote Up</th>
            <th>Vote Down</th>

        </tr>
        <Entry/>
    </table>)
}


export default Table