import React from 'react'

const APIEngine = () => {
  return (
    <React.Fragment>
        <div>
            <div>
                <h1>API Execution Engine</h1>
            </div>
            <div>
                <form>
                    <div>
                        <div>
                            <select>
                                <option value={"GET"}>GET</option>
                                <option value={"POST"}>POST</option>
                                <option value={"PUT"}>PUT</option>
                                <option value={"DELETE"}>DELETE</option>
                                <option value={"PATCH"}>PATCH</option>
                            </select>
                        </div>
                    </div>
                    <div>
                         <input type='text' placeholder='Enter API Endpoint' required></input>
                    </div>
                    <div>
                        <button type='submit'>Send</button>
                    </div>
                    <div>
                        <button type='submit'>Save</button>
                    </div>
                </form>
            </div>
        </div>
    </React.Fragment>
  )
}

export default APIEngine
