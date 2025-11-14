// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.24;



contract Greeter  {

   address public owner;
   string public greeting = "Hello ";

   constructor() {
     owner = msg.sender;
   }

   function greetMe(string memory _name) public view returns (string memory) {
       return string(abi.encodePacked(greeting, _name));
   }
   function getOwner() public view returns(address){
     return owner;
   }
}